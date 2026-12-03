# Jielv consumer acceptance fixture

Run on Linux with Bash, Git, GNU coreutils, npm, and Node 24.15.0+ or 26.x. On a GitHub-hosted Ubuntu runner, use Node 26.14.0 and unpack the fixture under `$RUNNER_TEMP`, outside the repository checkout.

```bash
fixture=/path/to/consumer
checkout=/path/to/Jielv
expected=16c53fff35e2b1cba8311574688c58bdf4639ea6
set -o pipefail
"$fixture/build.sh" "$checkout" "$expected" 2>&1 | tee "$fixture/build.log"
```

The pinned build verifies the checkout's HEAD and copies the 16 Git blobs at that commit, even when the working tree contains edits. `input-commit.txt` records the source revision and `template-inputs.sha256` identifies the actual inputs. With the SHA omitted, the same script copies and hashes working-tree bytes for pre-commit checks.

The first run installs exact direct dependency versions and writes `package-lock.json`. Subsequent runs use that lock with `npm ci`. Archive the lock with the build log, input revision, and input digest list when recording a run.

The check runs TypeScript on React TSX, `vue-tsc` on Vue SFCs, Angular's `ngc` with strict template checking and full AOT emission, and `svelte-check` on Svelte components. Tailwind 3 scans all 16 files, including Angular's inline HTML in TypeScript, before Vite bundles all four framework entry points.

Each Angular route bootstraps a standalone host that imports the corresponding Jielv component by name and renders its selector. Angular's Babel linker completes the library partials during the Vite build. The bundle check fails if the browser output contains the Angular runtime compiler.

To prepare and verify copies without installing dependencies or compiling, run:

```bash
"$fixture/prepare.sh" "$checkout" "$expected"
(cd "$fixture" && sha256sum --check template-inputs.sha256)
```

After a successful full build, serve the static output:

```bash
python3 -m http.server --bind 127.0.0.1 --directory "$fixture/dist" 4173
```

Use URLs such as `http://127.0.0.1:4173/#angular/list`. The framework segment accepts `react`, `vue`, `angular`, and `svelte`. The page segment accepts `list`, `detail`, `form`, and `dashboard`. Each route mounts one template. Changing the hash reloads the static page.

Playwright 1.65.2 is installed in the consumer package. A sibling script can load it with `createRequire(resolve(consumerDir, 'package.json'))('playwright')`. Install Chromium on the machine that runs the tests with `"$fixture/node_modules/.bin/playwright" install chromium` if it is not already available.
