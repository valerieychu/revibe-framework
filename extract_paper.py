#!/usr/bin/env python3
"""Step 1 of the revibe protocol (Adar et al., 2026, Section 4.1): split a paper PDF
into one markdown file per section, plus its images, so an agent can read it.

Two options support the paper-only condition of this study:
  --drop-section TEXT   remove any section whose heading contains TEXT (repeatable),
                        e.g. the Appendix I table of per-prompt results, so the
                        builder cannot tune its code to the reported numbers.
  --redact TEXT         replace TEXT everywhere with a placeholder (repeatable),
                        e.g. the authors' repository URL.

Usage:
  pip install pymupdf4llm
  python extract_paper.py paper.pdf paper/                       # full paper (rubric session)
  python extract_paper.py paper.pdf paper/ \
      --drop-section "Zero-Shot Results (Figure 5)" \
      --redact "https://github.com/awebson/prompt_semantics"     # build sessions
"""
import argparse
import re
import shutil
from pathlib import Path

import pymupdf4llm

HEADING = re.compile(r'^(#{1,6})\s+(.*\S)\s*$')

def drop_tables(body: str, labels: list[str]) -> str:
    blocks = re.split(r'\n\s*\n', body)
    is_table = lambda b: b.lstrip().startswith('|')
    drop = set()
    for label in labels:
        # caption = block that *starts* with "Table 2:" or "Table 2." (not "Table 2 shows...", not "Table 20")
        cap = re.compile(rf'^[\s*_]*{re.escape(label)}\s*[:.]', re.I)
        for i, b in enumerate(blocks):
            if cap.match(b):
                drop.add(i)
                for j in (i + 1, i - 1):          # caption above table (usual), else below
                    if 0 <= j < len(blocks) and is_table(blocks[j]):
                        drop.add(j)
                        break
    return '\n\n'.join(b for i, b in enumerate(blocks) if i not in drop)

def slug(text: str, max_len: int = 60) -> str:
    text = re.sub(r'[*_`]', '', text)                    # drop markdown emphasis
    text = re.sub(r'[^A-Za-z0-9]+', '_', text).strip('_')
    return text[:max_len] or 'section'


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('pdf', type=Path)
    ap.add_argument('out_dir', type=Path)
    ap.add_argument('--drop-section', action='append', default=[], metavar='TEXT')
    ap.add_argument('--redact', action='append', default=[], metavar='TEXT')
    ap.add_argument('--drop-table', action='append', default=[], metavar='LABEL',
                help='remove a table and its caption, e.g. "Table 2" (repeatable)')
    ap.add_argument('--placeholder', default='[removed for this study]')
    args = ap.parse_args()

    if args.out_dir.exists():
        shutil.rmtree(args.out_dir)
    img_dir = args.out_dir / 'images'
    img_dir.mkdir(parents=True)

    md = pymupdf4llm.to_markdown(str(args.pdf), write_images=True, image_path=str(img_dir),
                                 image_format='png', dpi=150)
    for text in args.redact:
        md = md.replace(text, args.placeholder)

    # Split on headings. Text before the first heading goes into 00_front_matter.md.
    sections, title, buf = [], 'front_matter', []
    for line in md.splitlines():
        m = HEADING.match(line)
        if m:
            sections.append((title, buf))
            title, buf = m.group(2), [line]
        else:
            buf.append(line)
    sections.append((title, buf))

    written, dropped = 0, []
    for title, lines in sections:
        body = '\n'.join(lines).strip()
        if not body:
            continue
        clean_title = re.sub(r'[*_`]', '', title)
        if any(d.lower() in clean_title.lower() for d in args.drop_section):
            dropped.append(clean_title)
            continue
        body = drop_tables(body, args.drop_table)
        written += 1
        (args.out_dir / f'{written:02d}_{slug(title)}.md').write_text(body + '\n')

    # Images referenced only by dropped sections stay on disk; remove any that no file mentions.
    all_text = '\n'.join(p.read_text() for p in args.out_dir.glob('*.md'))
    removed_imgs = [p for p in img_dir.iterdir() if p.name not in all_text]
    for p in removed_imgs:
        p.unlink()

    leftover = [t for t in args.redact if t in all_text]
    print(f'Wrote {written} section files and {len(list(img_dir.iterdir()))} images to {args.out_dir}/')
    print('Dropped sections:', dropped or 'none')
    if args.drop_section and not dropped:
        print('WARNING: no heading matched --drop-section; check the section titles in the output.')
    if leftover:
        print('WARNING: redacted text still present:', leftover)

if __name__ == '__main__':
    main()
