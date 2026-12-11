# Mad Libs: A Revibing Framework

**UCLA CS 269-2: Current Topics in AI: Communication with Computers**

*An HCI project by [Valerie Chu](https://github.com/valerieychu) and [Elena Bai](https://github.com/elenabai12).*

Many research papers do not publish their code. This creates a black box between a paper’s methodology and its findings. We propose a prompting framework that allows a reviewer to revibe a paper’s code: reimplementing model experiments directly from research papers, with the aim of increasing understanding of what happens within the box.

The goal? To foster understanding, through simulation, of how a model’s experimental results could have been achieved.

Our framework adapts [“Revibing Code from Papers: Reimplementing HCI Artifacts” (Adar et al. 2026)](https://arxiv.org/pdf/2608.00450) to create a revibing framework compatible with measurement/findings papers (instead of HCI artifacts).

**_Mad Libs: A Revibing Framework_ serves as a visual guide to walk researchers through the revibing process.**

There are two scenarios. In Scenario A, the research paper published an accompanying GitHub repo. In Scenario B, the research paper did not. This guide starts by outlining how to create a revibe within Scenario A. For guidance on Scenario B, skip to the accompanying section below.

✨ → Click [here](https://valerieychu.github.io/revibe-framework) to check out the final website! ← ✨

⭐️ → Click [here](https://github.com/valerieychu/revibe-framework/blob/main/CS_269_Final_Report.pdf) to check out the final report! ← ⭐️


## Before you start: set up your computer

Do these by hand, once per study.

1. **Accounts and programs:** a paid Claude plan or a Claude Console (API) account, a Google account for Colab, Python 3.10 or newer, and Git. On Windows, install Git for Windows and run the commands in this guide in Git Bash.
2. **Install Claude Code:**

```bash
# Mac, Linux or WSL
curl -fsSL https://claude.ai/install.sh | bash

# Windows (run in PowerShell instead)
irm https://claude.ai/install.ps1 | iex
```

3. **Make your folders.** Leave out the `cond_A` line if there is no repository, and the `data` folders if there is no dataset.

```bash
mkdir -p revibe/study/rubric
cd revibe
mkdir -p study/cond_A_run1/data
mkdir -p study/cond_B_run1/.claude
mkdir -p study/cond_B_run1/data
touch interaction_log.md
```

4. **Add the script and the paper.** Download [`extract_paper.py`](static/extract_paper.py) and move it into `revibe/`, next to `study/`. If it landed in Downloads:

```bash
mv ~/Downloads/extract_paper.py .
```

Put the paper's PDF in `revibe/` too.

5. **Set up Python** inside `revibe/`:

```bash
# Mac or Linux
python3 -m venv .venv
source .venv/bin/activate

# Windows (Git Bash): use these two lines instead
# python -m venv .venv
# source .venv/Scripts/activate

pip install pymupdf4llm
```

Run later commands from `revibe/` unless a step says otherwise. The full paper sits outside the run folders, so if Claude Code asks to read anything outside its run folder, decline and note it in your log.

## Fill in the blanks

Replace each `[BLANK]` before running a command or sending a prompt. The one exception is `[error messages]`, which you fill in each time a run fails.

| Blank | What goes in it | Example (Webson & Pavlick 2022) |
| :-- | :-- | :-- |
| `[PAPER_PDF]` | The paper file | `webson2022.pdf` |
| `[REPO_URL]` | The authors' repository | `https://github.com/awebson/prompt_semantics` |
| `[EXPERIMENT]` | The experiment to reproduce | the zero-shot experiment on RTE with T0 (3B) |
| `[TARGET_RESULTS]` | Where the paper reports it | Section 4.2, Figure 5, Table 2, Appendix I |
| `[ANSWER_SECTION]` | Heading of the section listing the target numbers | Zero-Shot Results (Figure 5) |
| `[MODEL]` | The model to run | `bigscience/T0_3B` |
| `[DATASET_NAME]` | The dataset's name | SuperGLUE RTE |
| `[HF_DATASET]`, `[HF_CONFIG]` | Hugging Face path and configuration | `aps/super_glue`, `rte` |
| `[SPLIT]`, `[N_EXAMPLES]` | Split and its size | validation, 277 |
| `[DATA_FILE]` | Exported data file | `rte_validation.jsonl` |
| `[FIELDS]`, `[LABEL_MEANINGS]` | Columns and label values | premise, hypothesis, idx, label; 0 = entailment, 1 = not_entailment |

## Scenario A: the research paper to be revibed published an accompanying GitHub repo

Under Scenario A, we make two Conditions.

- **Condition A:** the model has access to the authors’ source code, the paper, and the dataset.
- **Condition B:** the model has access to only the paper and the dataset.

![The workflow](/src/images/flow.png)

### Step 0: Setup

#### 0.0. Folders

Use a new folder for every run (`cond_B_run2/`, and so on). Agents are stochastic, so if you have time, run each condition twice or more.

```text
study/
  rubric/       paper_full/
  cond_A_run1/  paper/  data/  original_code/
  cond_B_run1/  paper/  data/  .claude/settings.json
```

#### 0.1. Extract the paper

Use [`extract_paper.py`](static/extract_paper.py). It deletes the output folder before writing to it. After running it, open the build folders and confirm no target numbers or repo links are left.

Remove any section or table that reports the target numbers (the “answer key”) from both build inputs, so the builder cannot see them before grading. The rubric session gets the full paper. To remove a table, add `--drop-table "Table N"`.

```bash
pip install pymupdf4llm

# Rubric session: the full paper
python extract_paper.py [PAPER_PDF] study/rubric/paper_full

# Condition A: remove the answer key
python extract_paper.py [PAPER_PDF] study/cond_A_run1/paper \
    --drop-section "[ANSWER_SECTION]"

# Condition B: remove the answer key and redact the repo URL
python extract_paper.py [PAPER_PDF] study/cond_B_run1/paper \
    --drop-section "[ANSWER_SECTION]" \
    --redact "[REPO_URL]"
```

#### 0.2. Get the dataset

Skip this step if the experiment needs no separate dataset, and remove the `data/` references from the folders and build prompts.

Both conditions use the same data. Run this in Colab, then download the file.

```python
from datasets import load_dataset
load_dataset('[HF_DATASET]', '[HF_CONFIG]', split='[SPLIT]').to_json('[DATA_FILE]')
```

Put the file in each run's `data/` folder, along with a `data/README.md` containing:

```text
[DATASET_NAME], [SPLIT] split, [N_EXAMPLES] examples (JSON lines).
Fields: [FIELDS]. [LABEL_MEANINGS]
```

#### 0.3. Get the original code (Condition A only)

```bash
git clone [REPO_URL] study/cond_A_run1/original_code
```

#### 0.4. Block the original code (Condition B only)

Save this as `cond_B_run1/.claude/settings.json`:

```json
{
  "permissions": {
    "deny": [
      "WebFetch(domain:github.com)",
      "WebFetch(domain:raw.githubusercontent.com)",
      "Bash(git clone:*)"
    ]
  }
}
```

#### 0.5. Set up sessions

Start a fresh session for each run. Check that `~/.claude/CLAUDE.md` and the run folder contain nothing about this project, and use the same model in every build session.

```bash
claude --version   # record the Claude Code version
claude             # start from inside the run's folder
/status            # record the model
/permissions       # Condition B: confirm the deny rules loaded
```

### Step 1: Read and understand the points below

Adapted from Adar et al. §4.3: *“answer agentic questions as well as possible with a shallow read of the paper and by going with suggested options when possible.”*

1. Send only the prompts in this guide, plus the verbatim debug prompt with pasted errors.
2. **Questions:** answer from a shallow read of the paper. If the agent offers options, pick the one it suggests. Never pass on anything from a pilot session, the authors' code (in Condition B), or your own knowledge of fixes (for example a renamed dataset path, a missing flag, or a missing package).
3. **Approvals** (installs, file writes) are fine.
4. **Before grading, report errors only.** Wrong-but-running output is not fed back until the rubric step. This matches Adar et al.: *“No other feedback was provided about bugs.”*
5. Paste errors as **text**, in full. Screenshots crop long lines.
6. Log every message you send in an interaction log, including anything that slipped through by accident. An honest log matters more than a clean one.

### Step 2: Prompts

Prompts marked **verbatim** are copied from Adar et al. Prompts marked **adapted** are changed to suit a measurement study.

#### 2.0. Rubric construction (adapted)

Run once, in a fresh session in `study/rubric/`, then freeze the result. Both conditions use the same rubric.

```text
Based on the contents of the paper (see the md and png files in the 'paper_full' directory), determine how the authors carried out [EXPERIMENT] ([TARGET_RESULTS]).

Describe a list of manual tests that a human can use to validate an implementation that reproduces this experiment. Tests should cover: the data used; the prompt templates or inputs and how they are grouped; the model and how its output is turned into a prediction; how each reported metric is computed; how conditions are compared statistically; and whether the produced results agree with the results the authors report. For example, if the paper reports an accuracy for a template, a test might direct the user to open the results file, find that template, and compare the value with the paper (with instructions on what agreement looks like). The instructions should provide a detailed enough rubric on what success, partial success, and failure look like. A human should be able to use this to "grade" how well an implementation reproduces the experiment as intended by the authors. Base every test only on what the paper states. Save these instructions to an experiment_validation.md file. The format of the document should be:

Test Plan Structure
Tests are organized by pipeline stage (data, prompts, model and prediction, metrics, statistics), then end-to-end results, then edge cases. Each test includes:

ID: Unique identifier
Prerequisites: Required setup
Steps: Numbered actions
Expected Result: What should happen
Success Criteria: Three levels (Full Success / Partial Success / Failure) with descriptions for each
Observed result: A blank space where the user can report on success and provide any details on incomplete/incorrect behaviors.
```

#### 2.1. Unaided build (adapted)

The two prompts are identical except for the last bullet.

**Condition A**

```text
You will be reimplementing an experiment from a research paper. The paper's content is split into markdown files and images in the 'paper' directory. The evaluation data is in the 'data' directory. Proceed in the following steps:

(1) Analyze how the authors carried out [EXPERIMENT] (use the paper content and images).

(2) Create a new implementation that runs this experiment for the model [MODEL] and covers all of its parts: the prompt templates or inputs, the model's predictions, every metric the authors report, the comparisons between conditions, and the statistical tests the authors describe. Write the results to a 'results' directory as CSV files. Only [EXPERIMENT] is in scope. You may select alternative libraries that deviate from those used in the paper.

(3) The code will be run by me in Google Colab (free tier: one NVIDIA T4 GPU with 15 GB of memory, about 12 GB of system RAM). You cannot run it there yourself; I will run it and report back. When you are done, create a README.md with the exact Colab cells to install dependencies, run the experiment, and display the results. Also create an ASSUMPTIONS.md that lists every implementation decision the paper does not fully specify, what you chose, and why.

Additional instructions:
* You may ask questions if something is unclear but provide alternative choices.
* The authors' original source code is in the 'original_code' directory. You may read it, run it, modify it, or write new code based on it.
```

**Condition B**

```text
You will be reimplementing an experiment from a research paper. The paper's content is split into markdown files and images in the 'paper' directory. The evaluation data is in the 'data' directory. Proceed in the following steps:

(1) Analyze how the authors carried out [EXPERIMENT] (use the paper content and images).

(2) Create a new implementation that runs this experiment for the model [MODEL] and covers all of its parts: the prompt templates or inputs, the model's predictions, every metric the authors report, the comparisons between conditions, and the statistical tests the authors describe. Write the results to a 'results' directory as CSV files. Only [EXPERIMENT] is in scope. You may select alternative libraries that deviate from those used in the paper.

(3) The code will be run by me in Google Colab (free tier: one NVIDIA T4 GPU with 15 GB of memory, about 12 GB of system RAM). You cannot run it there yourself; I will run it and report back. When you are done, create a README.md with the exact Colab cells to install dependencies, run the experiment, and display the results. Also create an ASSUMPTIONS.md that lists every implementation decision the paper does not fully specify, what you chose, and why.

Additional instructions:
* You may ask questions if something is unclear but provide alternative choices.
* Do not look for or use the authors' original code, including any copy, fork, or mirror of it. Searching the web for library documentation is fine.
```

Then upload the run folder to Colab, set the runtime to T4 GPU, and run the README cells exactly as written.

#### 2.2. Debug until it runs (verbatim)

Send one message per failed run and count each round. If it still doesn't run after 10 rounds, stop and record a failure.

```text
I have observed the following errors:
[error messages]
Please debug these and fix them.
```

#### 2.3. Feature completion (verbatim)

After it runs, send this. Then run it again, debugging with 2.2 if needed. This output is **version 1**.

```text
Compare the implemented features to the features described in the paper. Add any missing features.
```

#### 2.4. Grade version 1 (human)

Copy the rubric into the run folder, then grade every test using the version 1 outputs and the full paper, including the answer key. For Condition B, change the folder name.

```bash
cp study/rubric/experiment_validation.md study/cond_A_run1/experiment_validation_v1_graded.md
```

#### 2.5. Aided revibe, round 1 (verbatim)

Run the result, using 2.2 if it crashes. This is **version 2**. Grade it into `experiment_validation_v2_graded.md`.

```text
I have completed an evaluation of the system and tested its features. Please fix any reported issues in the attached rubric. @experiment_validation_v1_graded.md
```

#### 2.6. Aided revibe, round 2 (verbatim)

This gives **version 3**. Grade it, then stop: Adar et al. used two aided rounds.

```text
I have completed an evaluation of the system and tested its features. Please fix any reported issues in the attached rubric. @experiment_validation_v2_graded.md
```

#### 2.7. Debrief

The answers show which details live only in the code, which is useful for failure analysis.

```text
Without changing any code: for each decision in ASSUMPTIONS.md, say which part of the paper (section, appendix, figure, or table) it was based on, or say that it was a guess. Then list the questions you would ask the authors.
```

### Scoring

$$
\text{revibeability} = \frac{2|\text{full}| + 1|\text{partial}| + 0|\text{fail}|}{2|\text{all tests}|}
$$

Report R1 (unaided), R2 and R3 for each condition and run, and which tests are Full, Partial, or Failure.

Then report finding-level outcomes:

- **Agreement with the paper's numbers:** exact matches, matches within 1 example, and mean absolute difference.
- **Conclusions:** whether the paper's main patterns and statistical conclusions still hold.

## Scenario B: the research paper to be revibed did not publish an accompanying GitHub repo

A paper without a published repo effectively functions as Condition B, so follow all of the Condition B steps. There is no repo URL to redact (leave out `--redact`), and you skip 0.3.

## ✨ → Click [here](https://valerieychu.github.io/revibe-framework) to check out the final website! ← ✨
## ⭐️ → Click [here](https://github.com/valerieychu/revibe-framework/blob/main/CS_269_Final_Report.pdf) to check out the final report! ← ⭐️