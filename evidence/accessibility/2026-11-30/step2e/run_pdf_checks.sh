#!/bin/sh
# Step 2 part E (2026-11-30): machine checks of the key PDFs listed in documents.tsv.
# For each PDF: pdfinfo with ISO dates as stored in the file (metadata, tagging, forms), pdfinfo -struct (tag tree), pdffonts,
# and veraPDF with the PDF/UA-1 profile (JSON, every failed check listed).
# Files already saved in other evidence folders are read in place; the budget PDFs are in docs/.
# Run from the repository root: sh evidence/accessibility/2026-11-30/step2e/run_pdf_checks.sh
HERE=evidence/accessibility/2026-11-30/step2e
OUT=$HERE/pdf-checks
mkdir -p "$OUT"
{ echo "Run: $(date -u +%Y-%m-%dT%H:%M:%SZ)"; pdfinfo -v 2>&1 | head -1; verapdf --version 2>&1 | head -1; } > "$OUT/run-meta.txt"
tail -n +2 "$HERE/documents.tsv" | while IFS="$(printf '\t')" read -r id site title url saved; do
  case "$url" in *.pdf) ;; *) continue ;; esac
  f=${saved:-$HERE/docs/$id.pdf}
  echo "$id <- $f"
  TZ=UTC pdfinfo -isodates "$f" > "$OUT/$id.pdfinfo.txt" 2>&1
  pdfinfo -struct "$f" > "$OUT/$id.struct.txt" 2>&1
  pdffonts "$f" > "$OUT/$id.fonts.txt" 2>&1
  verapdf --flavour ua1 --format json --maxfailuresdisplayed -1 "$f" > "$OUT/$id.verapdf.json"
done
# The budget book report (about 3 MB) was gzipped after the run.
