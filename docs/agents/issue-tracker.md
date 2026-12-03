# Issue tracker: GitHub

Issues and specs live in `DavidHLP/jielv`.
Use an explicit --repo DavidHLP/jielv flag because gh may default to the upstream repository.

- Create: gh issue create --repo DavidHLP/jielv --title "..." --body-file <file>
- Read: gh issue view <number> --repo DavidHLP/jielv --json number,title,body,labels,comments
- List: gh issue list --repo DavidHLP/jielv --state open
- Comment: gh issue comment <number> --repo DavidHLP/jielv --body-file <file>
- Label: gh issue edit <number> --repo DavidHLP/jielv --add-label "<label>"
- Close: post the explanation, then use gh issue close <number> --repo DavidHLP/jielv.

When a skill says “publish to the issue tracker”, create an issue here.
When it says “fetch the relevant ticket”, read the issue here.

Use native sub-issues and issue dependencies when available.
Otherwise record “Part of #<parent>” and “Blocked by: #<blocker>”
in the issue body. A ticket is unblocked when all blockers are closed.

Report permission failures for this repository.

## Pull requests as a triage surface

PRs as a request surface: no.
