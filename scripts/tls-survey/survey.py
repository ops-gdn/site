# The TLS survey behind Brief 005: one ordinary handshake per domain, as a current
# browser would make it, recording the key exchange and the key of every certificate
# authority in the chain. Writes the per-site CSV published in src/data/.
#
#   python -I -X utf8 scripts/tls-survey/survey.py <domains.csv> <mozilla cacert.pem> <out.csv> <rawdir>
#
# <domains.csv> is a previous survey CSV (list, rank, domain columns), so a re-run asks
# exactly the same sites. <rawdir> keeps every s_client transcript as evidence.
#
# Needs OpenSSL 3.5+ on PATH: earlier versions do not offer X25519MLKEM768, and every
# site would read as "no post-quantum". The script refuses to run without it.
#
# Consolidated 12-14 from the Dec 8 scratch scripts (survey2, reparse, pqonly, mkcsv);
# the traps they hit are kept below where they bite.
import csv, hashlib, os, re, subprocess, sys, time, concurrent.futures as cf

PEM = re.compile(r"-----BEGIN CERTIFICATE-----.*?-----END CERTIFICATE-----", re.S)
COLUMNS = ["list", "rank", "domain", "host", "status", "tls", "key_exchange", "post_quantum", "pq_only_retry",
           "site_key", "p256_ca", "ca_keys", "root", "chain_verified"]


def certinfo(pem):
    x = subprocess.run(["openssl", "x509", "-noout", "-text", "-nameopt", "RFC2253"],
                       input=pem.encode(), capture_output=True).stdout.decode("utf-8", "replace")
    g = lambda pat: (re.search(pat, x).group(1).strip() if re.search(pat, x) else None)
    alg = g(r"Public Key Algorithm: (\S+)")
    bits = g(r"Public-Key: \((\d+) bit\)")
    # CA:TRUE, not position in the chain: sdr.gov serves its leaf twice, and counting
    # "every cert after the first" as a CA made that leaf a P-256 CA (found Dec 8).
    return {"subject": g(r"Subject: ([^\n]+)"), "issuer": g(r"Issuer: ([^\n]+)"), "alg": alg,
            "bits": int(bits) if bits else None,
            "curve": g(r"NIST CURVE: (\S+)") if alg == "id-ecPublicKey" else None, "ca": "CA:TRUE" in x}


def is256(c):
    return bool(c) and c["alg"] == "id-ecPublicKey" and c["curve"] == "P-256"


def keyname(c):
    return "" if not c else ("RSA-%d" % c["bits"] if c["alg"] == "rsaEncryption" else (c["curve"] or c["alg"]))


def cn(c):
    return (c["subject"] or "").split(",")[0].replace("CN=", "")


def handshake(host, rawdir, groups=None):
    cmd = ["openssl", "s_client", "-connect", f"{host}:443", "-servername", host, "-showcerts"]
    if groups:
        cmd += ["-groups", groups]
    try:
        p = subprocess.run(cmd, input=b"", capture_output=True, timeout=15)
    except subprocess.TimeoutExpired:
        return None
    out = (p.stdout + p.stderr).decode("utf-8", "replace")
    if rawdir:
        # Binary write: in text mode Windows turned s_client's CRLF into CR CR LF, the PEMs
        # read back with blank lines inside, and openssl parsed nothing (Dec 8 re-parse
        # first reported 1 P-256 site instead of 145).
        open(os.path.join(rawdir, host + ".txt"), "wb").write(out.encode("utf-8"))
    return out


def kex(group, tempkey):
    if group and group != "<NULL>":
        return group
    parts = [p.strip() for p in (tempkey or "").split(",")]   # "X25519, 253 bits" / "ECDH, prime256v1, 256 bits"
    if parts[0] == "ECDH" and len(parts) > 1:
        return parts[1]
    if parts[0] == "DH" and len(parts) > 1:
        return "DH-" + parts[1].split()[0]
    # No ephemeral key at all: TLS 1.2 RSA key transport (AES256-SHA and the like).
    return parts[0] or "RSA key transport"


def survey(dom, roots, rawdir):
    for host in (dom, "www." + dom):
        out = handshake(host, rawdir)
        pems = PEM.findall(out or "")
        if pems:
            break
    else:
        return {"host": "", "err": "timeout" if out is None else "nocert"}
    f = lambda pat: (m.group(1).strip() if (m := re.search(pat, out)) else None)
    chain = [certinfo(p) for p in pems]
    # Subject can legitimately be empty (Let's Encrypt YE1 leaves); the key never is. An
    # unparsed cert would silently count as "not P-256", so stop instead.
    if any(not c["alg"] for c in chain):
        raise SystemExit(f"unparsed certificate from {host}")
    # Servers rarely send the root, and Chrome counts any CA key in the chain, so name
    # the Mozilla root it anchors to. Stop at the first trusted anchor, as browsers do:
    # a served cross-signed root (GTS Root R4 signed by GlobalSign) is the anchor itself.
    root = next((roots[k] for c in chain for k in (c["subject"], c["issuer"]) if k in roots), None)
    group = f(r"Negotiated TLS1.3 group: (\S+)")
    return {"host": host, "tls": f(r"Protocol\s*:\s*(\S+)") or f(r"New, (TLSv[\d.]+)"), "group": group,
            "kex": kex(group, f(r"(?:Server|Peer) Temp Key: ([^\n]+)")), "verify": f(r"Verify return code: (\d+)"),
            "chain": chain, "root": root}


def pq_only(host):
    # Offered ONLY X25519MLKEM768: success means the site supports it but preferred a
    # classical group; failure means no post-quantum support at all.
    out = handshake(host, None, "X25519MLKEM768")
    if out is None:
        return "timeout"
    m = re.search(r"Negotiated TLS1.3 group: (\S+)", out)
    return m.group(1) if m and m.group(1) != "<NULL>" else "fail"


def main():
    src, rootfile, dst, rawdir = sys.argv[1:5]
    ver = subprocess.run(["openssl", "version"], capture_output=True, text=True).stdout.strip()
    if not re.match(r"OpenSSL 3\.([5-9]|\d\d)", ver):
        raise SystemExit(f"need OpenSSL 3.5+ for X25519MLKEM768, found: {ver or 'none'}")
    os.makedirs(rawdir, exist_ok=True)
    roots = {}
    for pem in PEM.findall(open(rootfile, encoding="utf-8").read()):
        c = certinfo(pem)
        roots.setdefault(c["subject"], c)
    sites = [(r["list"], r["rank"], r["domain"]) for r in csv.DictReader(open(src, encoding="utf-8"))]
    started = time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())
    with cf.ThreadPoolExecutor(24) as ex:
        res = dict(zip(sites, ex.map(lambda s: survey(s[2], roots, rawdir), sites)))
    retry = {s: r["host"] for s, r in res.items()
             if "err" not in r and r["verify"] == "0" and "MLKEM" not in (r["group"] or "")}
    with cf.ThreadPoolExecutor(24) as ex:
        pqo = dict(zip(retry, ex.map(pq_only, retry.values())))
    finished = time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())
    with open(dst, "w", newline="", encoding="utf-8") as fh:
        w = csv.writer(fh, lineterminator="\n")
        w.writerow(COLUMNS)
        for s, r in res.items():
            if "err" in r:
                w.writerow(list(s) + ["", "no answer (%s)" % r["err"]] + [""] * 9)
                continue
            cas = [c for c in r["chain"] if c["ca"]] + ([r["root"]] if r["root"] else [])
            w.writerow(list(s) + [r["host"], "answered", r["tls"] or "", r["kex"],
                                  "yes" if "MLKEM" in (r["group"] or "") else "no", pqo.get(s, ""),
                                  keyname(r["chain"][0]), "; ".join(dict.fromkeys(cn(c) for c in cas if is256(c))),
                                  "; ".join(keyname(c) for c in r["chain"] if c["ca"]),
                                  f"{cn(r['root'])} ({keyname(r['root'])})" if r["root"] else "",
                                  "yes" if r["verify"] == "0" else "no (%s)" % r["verify"]])
    digest = hashlib.sha256(open(rootfile, "rb").read()).hexdigest()
    print(f"{dst}: {len(res)} sites, {sum('err' not in r for r in res.values())} answered; "
          f"{started} to {finished}; {ver}; roots sha256 {digest}")


if __name__ == "__main__":
    main()
