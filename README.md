<h1 align="center">
  Revibing Code from Papers: Clarifying the black box between methodology and results
</h1>

## Mad Libs: A Revibing Framework

*An HCI project by [Valerie Chu](https://github.com/valerieychu) and [Elena Bai]().*
*(UCLA CS 269-2: Current Topics in AI: Communication with Computers)*

Many research papers do not publish their code. This creates a black box between a paper’s methodology and its findings. We propose a prompting framework that allows a reviewer to revibe a paper’s code: reimplementing model experiments directly from research papers, with the aim of increasing understanding of what happens within the box.

The goal? To foster understand, through simulation, how a model’s experimental results could have been achieved. 

Our framework adapts “Revibing Code from Papers: Reimplementing HCI Artifacts” [(Adar et al. 2026)](https://arxiv.org/pdf/2608.00450) to create a revibing framework compatible for measurement/findings papers (instead of HCI artifacts). 

**Mad Libs: A Revibing Framework serves as a visual guide to walk researchers through the revibing process.**

There are two scenarios. In Scenario A, the research paper published an accompanying GitHub repo. In Scenario B, the research paper did not. This project starts by outlining how to create a revibe within Scenario A. For guidance on Scenario B, skip to the accompanying section below. 

## Scenario A: the research paper to be revibed published an accompanying GitHub repo

Under Scenario A, we make two Conditions. 

Condition A - The model has access to the authors’ source code, the paper, and the dataset.

Condition B - The model has access to only the paper and the dataset.

<!-- ![Descriptive alt text](images/screenshot.png) -->

### Step 0: Setup

#### 0.0. Folders

#### 0.1. Extract paper

#### 0.2. Get dataset

#### 0.3. Get original code (Condition A only)

#### 0.4. Block original code (Condition B only)

#### 0.5. Set up sessions

### Step 1: Read and understand the points below:

Adapted from Adar et al. §4.3: *"answer agentic questions as well as possible with a shallow read of the paper and by going with suggested options when possible."*

1. Send only the prompts in this file, plus the verbatim debug prompt with pasted errors.
2. Questions: answer from a shallow read of the paper. If the agent offers options, pick the one it suggests. Never pass on anything from the pilot session, the authors' code (in Condition A), or your own knowledge of fixes (for example aps/super_glue, --no-input-eos, or protobuf). 
3. Approvals (installs, file writes) are fine. 
4. Before grading, report errors only. Wrong-but-running output (for example an accuracy of 0.30) is not fed back until the rubric step. This matches Adar et al.: *"No other feedback was provided about bugs."*
5. Paste errors as text, in full. Screenshots crop long lines.
6. Log every message sent in the Interaction log tab, including anything that slipped through by accident. An honest log matters more than a clean one.

### Step 2: Prompts

#### 2.0. Rubric construction

```Based on the contents of the paper (see the md and png files in the 'paper_full_extracted' directory), determine how the authors carried out their experiments to create Section 6.1 Simulation Results, Table 2, and Table 3. 

Describe a list of manual tests that a human can use to validate an implementation that reproduces this experiment. Tests should cover: the data used; the prompt templates and their categories; the model and how its output is turned into a prediction; how accuracy is computed; how prompt categories are compared statistically; and whether the produced results agree with the results the authors report. For example, if the paper reports an accuracy for a template, a test might direct the user to open the results file, find that template, and compare the value with the paper (with instructions on what agreement looks like). The instructions should provide a detailed enough rubric on what success, partial success, and failure look like. A human should be able to use this to "grade" how well an implementation reproduces the experiment as intended by the authors. Base every test only on what the paper states. Save these instructions to an experiment_validation.md file. The format of the document should be:

Test Plan Structure
Tests are organized by pipeline stage (data, prompts, model and prediction, accuracy, statistics), then end-to-end results, then edge cases. Each test includes:

ID: Unique identifier
Prerequisites: Required setup
Steps: Numbered actions
Expected Result: What should happen
Success Criteria: Three levels (Full Success / Partial Success / Failure) with
descriptions for each
Observed result: A blank space where the user can report on success and provide any details on incomplete/incorrect behaviors.
```

#### 2.1. Unaided build for Conditions A and B

#### 2.2. Debug until it runs

#### 2.3. Feature completion

#### 2.4. Grade version 1 (human)

#### 2.5. Aided revibe, round 1

#### 2.6. Aided revibe, round 2

#### 2.7. Debrief

### Scoring

$$
\text{revibeability} = \frac{2|\text{full}| + 1|\text{partial}| + 0|\text{fail}|}{2|\text{all tests}|}
$$

Report R1 (unaided), R2 and R3 for each condition and run. Report which tests are Full, which are Partial, which are Failure.

Then report finding-level outcomes. 

## Scenario B: the research paper to be revibed did not publish an accompanying GitHub repo

Do all steps for Condition B. Because Scenario B is a paper without a published GitHub repo, it effectively functions as just Condition B. 

You can click [here](https://valerieychu.github.io/revibe-framework) to check it out! 

If you have any questions or would love to chat please reach out to [Valerie Chu](valerieychu@gmail.com) or [Elena Bai](elenabai12@g.ucla.edu).