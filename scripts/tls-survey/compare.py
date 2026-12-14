# Brief 005's tallies from survey CSVs alone, and what changed between two runs.
#
#   python -I -X utf8 scripts/tls-survey/compare.py <before.csv> [<after.csv>]
#
# Denominator is sites whose chain OpenSSL verified, as in the brief. Run on the Dec 8
# CSV alone it must print 145/134 and 128/115; if it doesn't, the counting has drifted
# from what was published and no comparison from it can be trusted.
import csv, sys, collections as C

GTS = ("WE1", "WE2")   # the GTS ECC intermediates under GTS Root R4 / GlobalSign ECC Root R4


def load(path):
    return {(r["list"], r["domain"]): r for r in csv.DictReader(open(path, encoding="utf-8"))}


def tally(rows, name):
    v = [r for (l, _), r in rows.items() if l == name and r["chain_verified"] == "yes"]
    return {"answered": sum(r["status"] == "answered" for (l, _), r in rows.items() if l == name),
            "verified": len(v), "p256_ca": sum(bool(r["p256_ca"]) for r in v),
            "via_gts": sum(any(g in r["p256_ca"].split("; ") for g in GTS) for r in v),
            "post_quantum": sum(r["post_quantum"] == "yes" for r in v)}


runs = [load(p) for p in sys.argv[1:3]]
for name in ("top1000", "federal"):
    t = [tally(r, name) for r in runs]
    print(f"\n{name}")
    for k in t[0]:
        print(f"  {k:13}" + "".join(f"{x[k]:>7}" for x in t) + (f"  ({t[1][k] - t[0][k]:+d})" if len(t) > 1 else ""))
if len(runs) < 2:
    sys.exit()

# Site by site, only among sites verified in both runs, so a timeout is never read as a
# site leaving P-256.
a, b = runs
both = [k for k in a if k in b and a[k]["chain_verified"] == b[k]["chain_verified"] == "yes"]
moves = C.Counter()
for k in both:
    x, y = a[k], b[k]
    if x["p256_ca"] != y["p256_ca"] or x["root"] != y["root"]:
        moves[(k[0], x["p256_ca"] or "-", x["root"], y["p256_ca"] or "-", y["root"])] += 1
    if x["post_quantum"] != y["post_quantum"]:
        moves[(k[0], "pq " + x["post_quantum"], "", "pq " + y["post_quantum"], "")] += 1
print(f"\nchanged, among {len(both)} sites verified in both runs:")
for (l, p0, r0, p1, r1), n in moves.most_common():
    print(f"  {n:4}  {l:8} {p0} [{r0}]  ->  {p1} [{r1}]")
lost = [k for k in a if k in b and a[k]["chain_verified"] == "yes" and b[k]["chain_verified"] != "yes"]
print(f"\nverified before, not now: {len(lost)}", sorted(d for _, d in lost)[:20])
