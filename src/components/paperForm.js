import React from 'react';

// [key, label, example from Webson & Pavlick (2022), only shown when...]
const FIELDS = [
  ['AUTHORS', 'Authors', 'Webson & Pavlick (2022)'],
  ['TITLE', 'Paper title', 'Do Prompt-Based Models Really Understand the Meaning of Their Prompts?'],
  ['PAPER_LINK', 'arXiv link', 'https://arxiv.org/abs/2109.01247'],
  ['REPO_URL', "Authors' repository", 'https://github.com/awebson/prompt_semantics', 'repo'],
  ['EXPERIMENT', 'Experiment to reproduce', 'the zero-shot experiment on RTE with T0 (3B)'],
  ['TARGET_RESULTS', 'Where the paper reports it', 'Section 4.2, Figure 5, Table 2, Appendix I'],
  ['ANSWER_SECTION', 'Headings to hide from the builder (separate with ;) (ex. "6.1 Simulation Results; 7.1 LLM Variants; F Training Details")', 'Zero-Shot Results (Figure 5)'],
  ['ANSWER_TABLES', 'Tables to hide (separate with ;)', ''],
  ['MODEL', 'Model', 'bigscience/T0_3B'],
  ['DATASET_NAME', 'Dataset name', 'SuperGLUE RTE', 'data'],
  ['HF_DATASET', 'Hugging Face path', 'aps/super_glue', 'data'],
  ['HF_CONFIG', 'Hugging Face config (write "default" if none)', 'rte', 'data'],
  ['SPLIT', 'Split', 'validation', 'data'],
  ['N_EXAMPLES', 'Number of examples', '277', 'data'],
  ['DATA_FILE', 'Data file name', 'rte_validation.jsonl', 'data'],
  ['FIELDS', 'Data fields', 'premise, hypothesis, idx, label', 'data'],
  ['LABEL_MEANINGS', 'Label meanings', 'label: 0 = entailment, 1 = not_entailment.', 'data'],
];

export const EXAMPLE = Object.fromEntries(FIELDS.map(([key, , example]) => [key, example]));

const PaperForm = ({ values, hasRepo, hasData, onChange, onToggle, onExample, onClear, onSave, saveStatus }) => {
  const visible = FIELDS.filter(
    ([, , , when]) => !when || (when === 'repo' && hasRepo) || (when === 'data' && hasData)
  );

  return (
    <form className='paper-form' onSubmit={(e) => e.preventDefault()}>
      <label className='toggle'>
        <input type='checkbox' checked={hasRepo} onChange={(e) => onToggle('hasRepo', e.target.checked)} />
        The authors published a code repository (Scenario A)
      </label>
      <label className='toggle'>
        <input type='checkbox' checked={hasData} onChange={(e) => onToggle('hasData', e.target.checked)} />
        The experiment needs a separate dataset
      </label>

      {visible.map(([key, label, example]) => (
        <label key={key} className='field'>
          <span>{label}</span>
          <input
            type='text'
            value={values[key] || ''}
            placeholder={example ? `e.g. ${example}` : 'optional'}
            onChange={(e) => onChange(key, e.target.value)}
          />
        </label>
      ))}

      <div className='actions'>
        <button type='button' onClick={onSave}>
          {saveStatus || 'Save'}
        </button>
        <button type='button' onClick={onExample}>Load Webson &amp; Pavlick example</button>
        <button type='button' onClick={onClear}>Clear</button>
      </div>
    </form>
  );
};

export default PaperForm;
