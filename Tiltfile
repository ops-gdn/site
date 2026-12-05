###############################################################################
# DEVOPS GARDEN LOCAL LOOP
#
# A table of contents, following templatemechanics/tilt: each tier is a file
# under tilt/, and the profile decides how much runs on every save.
#
#   tilt up --port 10390                        minimal: preview + checks on save,
#                                               smoke tests on a button
#   tilt up --port 10390 -- --profile=full      + smoke tests (desktop + phone)
#                                               after every build
#   tilt ci --port 10390 -- --profile=full      the same once; exits non-zero on
#                                               any failure
#
# Port 10390 because other dev loops on this machine own 10350 (platform),
# 10352 (TruthForm), 10370 (Beetly) and 10380.
#
# No cluster and no Docker: production is static files on GitHub Pages, so the
# closest local copy is the built _site served as plain files (pages-preview,
# the same server the smoke tests use). A kind cluster would add a runtime that
# production does not have.
###############################################################################

config.define_string("profile", args=False, usage="minimal | full")
cfg = config.parse()

PROFILES = ["minimal", "full"]
PROFILE = cfg.get("profile", "minimal")
if PROFILE not in PROFILES:
    fail("unknown --profile=%s; expected one of %s" % (PROFILE, ", ".join(PROFILES)))
print("Profile: %s" % PROFILE)

# include() does not share the root scope, so tiers that depend on the profile
# are functions that are told it.
load("./tilt/checks.tilt", "checks")
load("./tilt/smoke.tilt", "smoke")

include("./tilt/site.tilt")
checks(with_smoke = PROFILE == "full")
smoke(button = PROFILE == "minimal")
