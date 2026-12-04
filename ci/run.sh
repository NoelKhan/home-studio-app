#!/usr/bin/env bash
# Local CI for home-studio-app. The pre-push gate, the Mac runner and the
# public copy's ci.yml all run this script.
#   bash ci/run.sh          check (install, typecheck, lint, test, build, ...)
#   bash ci/run.sh --fast   the same: there is only one stage and no services
#                           stage, so the full run and --fast are identical.
# STAGES=check limits the run to that stage.
set -euo pipefail
# shellcheck source=/dev/null
. "$(dirname "$0")/lib.sh"
ci_init "$@"

# check-project.sh takes the project folder relative to the git root: in the
# monorepo that is "home-studio-app", in the public copy it is ".".
check() {
  local project
  project=$(git rev-parse --show-prefix)
  project=${project%/}
  bash .github/scripts/check-project.sh "${project:-.}"
}

ci_stage check check
ci_finish
