// Turns "https://arxiv.org/abs/2109.01247" (or /pdf/, /html/) into "2109.01247"
export const arxivId = (link = '') => {
  const match = link
    .trim()
    .match(/arxiv\.org\/(?:abs|pdf|html)\/([^?#]+?)(?:\.pdf)?\/?(?:[?#].*)?$/i);
  return match ? match[1] : '';
};

// Replaces [BLANK] with its value. Empty blanks stay visible.
export const fill = (template, values) =>
  template.replace(/\[([A-Z_]+)\]/g, (blank, key) => values[key]?.trim() || blank);

// "Table 2; Table 3" -> ['Table 2', 'Table 3']
const list = (text = '') =>
  text
    .split(';')
    .map((item) => item.trim())
    .filter(Boolean);

export const extractCommands = (values, hasRepo) => {
  const sections = list(values.ANSWER_SECTION);
  const tables = list(values.ANSWER_TABLES);
  if (!sections.length && !tables.length) sections.push('[ANSWER_SECTION]');

  const drops = [
    ...sections.map((s) => `--drop-section "${s}"`),
    ...tables.map((t) => `--drop-table "${t}"`),
  ];
  const command = (folder, flags = []) =>
    [`python extract_paper.py [PAPER_PDF] ${folder}`, ...flags].join(' \\\n    ');

  const lines = [
    'pip install pymupdf4llm',
    '',
    '# Rubric session: the full paper',
    command('study/rubric/paper_full'),
  ];
  if (hasRepo) {
    lines.push(
      '',
      '# Condition A: remove the answer key',
      command('study/cond_A_run1/paper', drops),
      '',
      '# Condition B: remove the answer key and redact the repo URL',
      command('study/cond_B_run1/paper', [...drops, '--redact "[REPO_URL]"'])
    );
  } else {
    lines.push(
      '',
      '# Condition B: remove the answer key',
      command('study/cond_B_run1/paper', drops)
    );
  }
  return fill(lines.join('\n'), values);
};
