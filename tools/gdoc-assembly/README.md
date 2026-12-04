# Google Doc assembly scripts (internal)

Helper scripts used on 2026-12-04 to build the final report Google Doc from the 12 Markdown deliverables. The process, the settings and the order of the steps are in [`docs/internal-final-document-assembly.md`](../../docs/internal-final-document-assembly.md); read it first.

The scripts are kept as they were run. They are working tools, not a finished program: they read a saved `read_doc` result (the JSON the Google Docs connector returns) and print or write `documents.batchUpdate` request lists, which are then sent through the Google Docs connector with `writeControl.requiredRevisionId` taken from a fresh read. Python 3, standard library only.

| Script | Used for |
| --- | --- |
| `mdparse.py` | Parses and cleans the Markdown deliverables (link rules, finding IDs, images, tables). Shared by the others. `ROOT` is the repository root. |
| `build.py`, `emit.py` | First method: build request batches that append each part to the doc. Replaced by the HTML import (see the assembly document), but `build.py` still holds the part list and `emit.py` the column-width rule. |
| `tohtml.py` | Generates the whole report as one HTML file for the Google Drive import (`python3 tohtml.py OUT.html`). |
| `dump.py` | Prints the cleaned text of a deliverable, for review. |
| `docload.py` | Loads a saved `read_doc` result. |
| `covers.py`, `analyze.py` | Inspect the covers; count headings, links, images and tables in a read. |
| `post.py` | Post-import fixes: cover styles and rules, page breaks. |
| `vlinks.py` | Check that each finding link points to the intended heading. |
| `hier.py` | Heading hierarchy (sizes, colors, rule below Heading 2). |
| `itables.py`, `fixtables.py`, `nxt.sh` | Rebuild the tables the import left as raw `|` lines (`nxt.sh SAVED_READ N` writes `tbA.json` / `tbB.json`, each under about 27 KB). |
| `fixind.py`, `ctx.py` | Restore the bullet and indent of list items around the rebuilt tables; list the paragraphs around each table. |

`fixtables.py` also reads `fh_ids.json`, a map of finding IDs to heading IDs for that doc. It is not kept here: build it again from a fresh read.
