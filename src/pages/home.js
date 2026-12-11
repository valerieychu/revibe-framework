import React, { useEffect, useState } from 'react';
import { withPrefix } from 'gatsby';
import '../styles/global.less';
import '../styles/home.less';
import '../styles/guide.less';
import flow from '../images/flow.png';
import CodeBlock from '../components/codechunk';
import PaperForm, { EXAMPLE } from '../components/paperForm';
import { arxivId, fill, extractCommands } from '../utils/fill';

import setupClaude from '!!raw-loader!../snippets/setup-claude.txt';
import setupScript from '!!raw-loader!../snippets/setup-script.txt';
import setupPython from '!!raw-loader!../snippets/setup-python.txt';
import folders from '!!raw-loader!../snippets/00.txt';
import dataset from '!!raw-loader!../snippets/02.txt';
import datasetReadme from '!!raw-loader!../snippets/02-readme.txt';
import clone from '!!raw-loader!../snippets/03.txt';
import block from '!!raw-loader!../snippets/04.txt';
import session from '!!raw-loader!../snippets/05.txt';
import rubric from '!!raw-loader!../snippets/20.txt';
import buildA from '!!raw-loader!../snippets/21-a.txt';
import buildB from '!!raw-loader!../snippets/21-b.txt';
import debug from '!!raw-loader!../snippets/22.txt';
import complete from '!!raw-loader!../snippets/23.txt';
import grade from '!!raw-loader!../snippets/24.txt';
import aided1 from '!!raw-loader!../snippets/25.txt';
import aided2 from '!!raw-loader!../snippets/26.txt';
import debrief from '!!raw-loader!../snippets/27.txt';

// Change this to your repository
const REPO_LINK = 'https://github.com/YOUR-USERNAME/YOUR-REPO';
const EMPTY = { values: {}, hasRepo: true, hasData: true };
const STORAGE_KEY = 'madlibs-paper-v2';

// Returns false if the browser blocks storage
const store = (paper) => {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(paper));
    return true;
  } catch {
    return false;
  }
};

const Home = () => {
  const [paper, setPaper] = useState(EMPTY);

  const [saveStatus, setSaveStatus] = useState('');

  // Restore saved entries. Runs only in the browser, so Gatsby's build is safe.
  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY));
      if (saved) setPaper({ ...EMPTY, ...saved });
    } catch {}
  }, []);

  // Every edit is saved, so a reload keeps it
  const update = (next) => {
    setPaper(next);
    store(next);
  };

  const handleSave = () => {
    setSaveStatus(store(paper) ? 'Saved!' : 'Could not save');
    setTimeout(() => setSaveStatus(''), 2000);
  };

  const handleClear = () => {
    setPaper(EMPTY);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {}
  };

  // Typing a new paper's authors, title or link removes leftover example values
  const updateField = (key, value) => {
    const newPaper = ['AUTHORS', 'TITLE', 'PAPER_LINK'].includes(key);
    const kept = Object.fromEntries(
      Object.entries(paper.values).filter(
        ([k, v]) => !newPaper || v !== EXAMPLE[k],
      ),
    );
    update({ ...paper, values: { ...kept, [key]: value } });
  };

  const { hasRepo, hasData } = paper;
  const id = arxivId(paper.values.PAPER_LINK);
  const values = {
    ...paper.values,
    PAPER_PDF: id ? `${id.replace('/', '_')}.pdf` : '',
  };
  const f = (template) => fill(template, values);

  const folderTree = folders
    .split('\n')
    .filter((line) => hasRepo || !line.includes('cond_A'))
    .map((line) => (hasData ? line : line.replace('  data/', '')))
    .join('\n');

  const forData = (prompt) =>
    hasData
      ? prompt
      : prompt.replace(" The evaluation data is in the 'data' directory.", '');

  const setupFolders = [
    'mkdir -p revibe/study/rubric',
    'cd revibe',
    hasRepo && `mkdir -p study/cond_A_run1${hasData ? '/data' : ''}`,
    'mkdir -p study/cond_B_run1/.claude',
    hasData && 'mkdir -p study/cond_B_run1/data',
    'touch interaction_log.md',
  ]
    .filter(Boolean)
    .join('\n');

  const studyQuestion = `Can a coding agent reproduce [EXPERIMENT] from "[TITLE]" by [AUTHORS] ([PAPER_LINK])${
    hasRepo
      ? " when it has (A) the authors' source code, or (B) no source code? How do the two compare in revibeability?"
      : ' without the source code? How revibeable is it?'
  }`;

  const copyRubric = (version) =>
    `cp study/rubric/experiment_validation.md study/${
      hasRepo ? 'cond_A_run1' : 'cond_B_run1'
    }/experiment_validation_${version}_graded.md`;

  return (
    <>
      <div className='intro'>
        <div className='centered-text'>
          {/* So that the blobs can go behind everything */}
          <div className='blob'>
            <h1 className='h0'>
              Mad
              <br />
              Libs
            </h1>
            <h2 className='h05'>A revibing framework.</h2>
            <h3 className='h4'>by Valerie Chu and Elena Bai</h3>
          </div>
        </div>
      </div>

      <main className='guide'>
        <h1 className='h1'>How this works</h1>
        <p>
          An HCI project for UCLA CS 269: Current Topics in AI: Communication
          with Computers.
        </p>
        <p>
          Many research papers do not publish their code. This creates a black
          box between a paper’s methodology and its findings. We propose a
          prompting framework that allows a reviewer to revibe a paper’s code:
          reimplementing model experiments directly from research papers, with
          the aim of increasing understanding of what happens within the box.
        </p>
        <p>
          The goal? To foster understanding, through simulation, of how a
          model’s experimental results could have been achieved.
        </p>
        <p>
          Our framework adapts{' '}
          <a href='https://arxiv.org/pdf/2608.00450'>
            “Revibing Code from Papers: Reimplementing HCI Artifacts” (Adar et
            al. 2026)
          </a>{' '}
          to create a revibing framework compatible with measurement/findings
          papers (instead of HCI artifacts).
        </p>
        <p>
          <b>
            <i>Mad Libs: A Revibing Framework</i> serves as a visual guide to
            walk researchers through the revibing process.
          </b>
        </p>
        <p>
          There are two scenarios. In Scenario A, the research paper published
          an accompanying GitHub repo. In Scenario B, the research paper did
          not. This guide starts by outlining how to create a revibe within
          Scenario A. For guidance on Scenario B,{' '}
          <a href='#scenario-b'>skip to the accompanying section below</a>.
        </p>

        <button
          className='view-this-project'
          style={{ marginRight: '1rem' }}
          onClick={() =>
            window.open(
              'https://github.com/valerieychu/revibe-framework',
              '_blank',
            )
          }>
          GitHub Repo
        </button>

        <button
          className='view-this-project'
          style={{ marginRight: '1rem' }}
          onClick={() =>
            window.open(
              'https://github.com/valerieychu/revibe-framework/blob/main/CS_269_Final_Report.pdf',
              '_blank',
            )
          }>
          Final Report
        </button>

        {hasRepo ? (
          <>
            <h2>
              Scenario A: the research paper to be revibed published an
              accompanying GitHub repo
            </h2>
            <p>Under Scenario A, we make two Conditions.</p>
            <ul>
              <li>
                <b>Condition A:</b> the model has access to the authors’ source
                code, the paper{hasData && ', and the dataset'}.
              </li>
              <li>
                <b>Condition B:</b> the model has access to only the paper
                {hasData && ' and the dataset'}.
              </li>
            </ul>
          </>
        ) : (
          <>
            <h2 id='scenario-b'>
              Scenario B: the paper did not publish a GitHub repo
            </h2>
            <p>
              There is only Condition B: the model has the paper and any
              dataset.
            </p>
          </>
        )}

        <figure>
          <img
            src={flow}
            alt='The revibing workflow.'
            style={{ display: 'block', marginBottom: 15 }}
          />
          <figcaption>
            A visual overview of the revibe process under Scenario A.
          </figcaption>
        </figure>

        <h2>Your paper</h2>
        <p>
          Fill this in once and the blocks below update. Anything you leave
          empty stays as a <code>[BLANK]</code>.
        </p>
        <PaperForm
          values={paper.values}
          hasRepo={hasRepo}
          hasData={hasData}
          onChange={updateField}
          onToggle={(key, value) => update({ ...paper, [key]: value })}
          saveStatus={saveStatus}
          onSave={handleSave}
          onExample={() =>
            setPaper({ values: EXAMPLE, hasRepo: true, hasData: true })
          }
          onClear={handleClear}
        />

        <h2>Before you start: set up your computer</h2>
        <p>Do these by hand, once per study.</p>

        <h4>1. Get accounts and programs</h4>
        <ul>
          <li>
            A paid Claude plan or a Claude Console (API) account, for Claude
            Code.
          </li>
          <li>A Google account, to run the code in Google Colab.</li>
          <li>Python 3.10 or newer.</li>
          <li>
            Git. On Windows, install Git for Windows and run the commands in
            this guide in Git Bash.
          </li>
        </ul>

        <h4>2. Install Claude Code</h4>
        <CodeBlock code={setupClaude} language='bash' />

        <h4>3. Make your folders</h4>
        <p>
          Open a terminal where you want the project to live. If your paper has
          no repository or dataset, uncheck those boxes under “Your paper”
          first.
        </p>
        <CodeBlock code={setupFolders} language='bash' />

        <h4>4. Add the script and the paper</h4>
        <p>
          <a
            href='https://github.com/valerieychu/revibe-framework/blob/main/extract_paper.py'
            download>
            Download extract_paper.py
          </a>{' '}
          and move it into the <code>revibe/</code> folder, next to{' '}
          <code>study/</code>. If it landed in Downloads:
        </p>
        <CodeBlock code={setupScript} language='bash' />
        <p>
          Put the paper's PDF in <code>revibe/</code> too. Its filename must
          match the one in step 0.1.
        </p>

        <h4>5. Set up Python</h4>
        <p>
          Run this inside <code>revibe/</code>.
        </p>
        <CodeBlock code={setupPython} language='bash' />
        <p>
          Run later commands from <code>revibe/</code> unless a step says
          otherwise. The full paper sits outside the run folders, so if Claude
          Code asks to read anything outside its run folder, decline and note it
          in your log.
        </p>

        <h4>Study question</h4>
        <CodeBlock code={f(studyQuestion)} language='text' />

        <h3>Step 0: Setup</h3>

        <h4>0.0. Folders</h4>
        <p>
          Use a new folder for every run (<code>cond_B_run2/</code>, and so on).
          Agents are stochastic, so if you have time, run each condition twice
          or more.
        </p>
        <CodeBlock code={folderTree} language='text' wrap={false} />

        <h4>0.1. Extract the paper</h4>
        <p>
          Remove any section or table that reports the target numbers (the
          “answer key”) from both build inputs, so the builder cannot see them
          before grading. The rubric session gets the full paper. To remove a
          table, add <code>--drop-table "Table N"</code>.
        </p>
        <p>
          Make sure{' '}
          <a
            href='https://github.com/valerieychu/revibe-framework/blob/main/extract_paper.py'
            download>
            extract_paper.py
          </a>{' '}
          is downloaded. Each command below saves the extracted paper into a{' '}
          <code>paper</code> or <code>paper_full</code> folder. If that folder
          already exists, the script erases it first, so don't keep your own
          files there. Afterwards, open the <code>paper</code> folder in each
          run and check that the target numbers are gone. For Condition B, also
          check that the repo link is gone. Then run the following:
        </p>
        {id && (
          <CodeBlock
            code={`curl -L https://arxiv.org/pdf/${id} -o ${values.PAPER_PDF}`}
            language='bash'
          />
        )}
        <CodeBlock code={extractCommands(values, hasRepo)} language='bash' />
        <p>
          Manually double check to make sure everything you filled out in
          headings and tables to hide are indeed not extracted.
        </p>

        <h4>0.2. Get the dataset</h4>
        {hasData ? (
          <>
            <p>
              Use the same data for every run. Run this in Colab, then download
              the file. (You probably need to tweak the code below depending on
              your dataset.) If the dataset isn't on Hugging Face, skip the
              command below, download the data from the source the paper cites,
              and put it in <code>data/</code> with the README as specified
              below.
            </p>
            <CodeBlock code={f(dataset)} language='python' />
            <p>
              Put the file in each run's <code>data/</code> folder, along with a{' '}
              <code>data/README.md</code> containing:
            </p>
            <CodeBlock code={f(datasetReadme)} language='text' />
          </>
        ) : (
          <p>Skip: this experiment needs no separate dataset.</p>
        )}
        <p>
          (Basically, study/cond_a_run1/data/README.md should be the same as
          study/cond_b_run1/data/README.md, and
          study/cond_a_run1/data/datafilename.jsonl should be the same as
          study/cond_b_run1/data/datafilename.jsonl)
        </p>

        <h4>0.3. Get the original code (Condition A only)</h4>
        {hasRepo ? (
          <CodeBlock code={f(clone)} language='bash' />
        ) : (
          <p>Skip: there is no repository.</p>
        )}

        <h4>0.4. Block the original code (Condition B only)</h4>
        <p>
          Save this as <code>cond_B_run1/.claude/settings.json</code>:
        </p>
        <CodeBlock code={block} language='json' />
        <p>To check it worked:</p>
        <CodeBlock
          code='cat study/cond_B_run1/.claude/settings.json'
          language='json'
        />

        <h4>0.5. Set up sessions</h4>
        <p>
          Start a fresh session for each run. (If you encounter any problems,
          make sure you're logged in.) Check that{' '}
          <code>~/.claude/CLAUDE.md</code> and the run folder contain nothing
          about this project, and use the same model in every build session.
        </p>
        <CodeBlock code={session} language='bash' />

        <h3>Step 1: Read and understand the points below</h3>
        <p>
          Adapted from Adar et al. §4.3:{' '}
          <i>
            “answer agentic questions as well as possible with a shallow read of
            the paper and by going with suggested options when possible.”
          </i>
        </p>
        <ol>
          <li>
            Send only the prompts in this guide, plus the verbatim debug prompt
            with pasted errors.
          </li>
          <li>
            <b>Questions:</b> answer from a shallow read of the paper. If the
            agent offers options, pick the one it suggests. Never pass on
            anything from a pilot session, the authors' code (in Condition B),
            or your own knowledge of fixes (for example a renamed dataset path,
            a missing flag, or a missing package).
          </li>
          <li>
            <b>Approvals</b> (installs, file writes) are fine.
          </li>
          <li>
            <b>Before grading, report errors only.</b> Wrong-but-running output
            is not fed back until the rubric step. This matches Adar et al.:{' '}
            <i>“No other feedback was provided about bugs.”</i>
          </li>
          <li>
            Paste errors as <b>text</b>, in full. Screenshots crop long lines.
          </li>
          <li>
            Log every message you send in an interaction log, including anything
            that slipped through by accident. An honest log matters more than a
            clean one.
          </li>
        </ol>

        <h3>Step 2: Prompts</h3>
        <p>
          (For those interested, prompts marked <b>verbatim</b> are copied from
          Adar et al. Prompts marked <b>adapted</b> are changed to suit a
          measurement/findings study.)
        </p>

        <h4>2.0. Rubric construction (adapted)</h4>
        <p>
          Run once, in a fresh session in <code>study/rubric/</code>, then
          freeze the result. Both conditions use the same rubric.
        </p>
        <CodeBlock code={f(rubric)} language='text' />
        <p>Now exit the session and begin a new one.</p>

        <h4>2.1. Unaided build (adapted)</h4>
        <p>From now on, there's a split: Condition A and Condition B.</p>
        <p>
          Condition A: start a new Claude session inside study/cond_A_run1/ and
          do 2.1 through 2.7.
        </p>
        <p>
          Condition B: start a new Claude session inside study/cond_A_run1/ and
          do 2.1 through 2.7.
        </p>
        <p>
          Within a condition, stay in the same session from 2.1 to 2.7. If you
          close it, run <code>claude --continue</code> from that run folder to
          pick up where you left off. The sessions are separate though, so it
          doesn't matter whether you do Condition A or Condition B first.
        </p>

        {hasRepo && (
          <>
            <p>
              The two prompts below are identical except for the last bullet
              point.
            </p>
            <p>
              <b>Condition A</b>
            </p>
            <p>
              You must make sure you've exited the previous session. Now cd into
              Condition A and start a new session.
            </p>
            <CodeBlock code='cd study/cond_A_run1 && claude' language='bash' />
            <CodeBlock code={f(forData(buildA))} language='text' />
          </>
        )}
        <p>
          <b>Condition B</b>
        </p>
        <p>
          Remember, Condition A and Condition B are ran in separate sessions. So
          don't do Condition B until you've finished 2.1 to 2.7 for Condition A.
        </p>
        <p>
          Before beginning Condition B, you must make sure you've exited the
          previous session. Now cd into Condition B and start a new session.
        </p>
        <CodeBlock code={f(forData(buildB))} language='text' />
        <p>
          Then upload the run folder (cond_A_run1) to Colab, set the runtime to
          T4 GPU, and run the README cells exactly as written.
        </p>

        <h4>2.2. Debug until it runs (verbatim)</h4>
        <p>
          Send this message once per failed run. If it still doesn't run after
          10 rounds, stop and record that as a failure.
        </p>
        <CodeBlock code={debug} language='text' />

        <h4>2.3. Feature completion (verbatim)</h4>
        <p>
          Once the code runs in Colab without errors, paste this message into
          the same Claude Code session.
        </p>
        {/* <p>
          After it runs, send this message. Then run it again, debugging with
          2.2 if needed. We'll call this output "<b>version 1</b>".
        </p> */}
        <CodeBlock code={complete} language='text' />
        <p>
          The AI agent has now changed the code on your computer, so open the
          README.md that Claude wrote in the run folder as described per 2.1.
          Copy each command into a Colab cell, replacing the old copy, and run
          them in order. Follow 2.2's procedure for any errors. Download the{' '}
          <code>results/</code> folder into your run folder. We'll call this
          output "<b>version 1</b>
          ".
        </p>

        <h4>2.4. Grade version 1 (human)</h4>
        <p>
          Note that all grading throughout the revibe process should be done by
          hand (human).
        </p>
        <p>
          Run this command to make a copy of the blank rubric. For Condition B,
          change <code>cond_A</code> to <code>cond_B</code>.
        </p>
        <CodeBlock code={copyRubric('v1')} language='bash' />
        <p>
          Open the copy. Compare the version 1 results with the full, original
          paper (including the "answer key" hidden from the AI agent), and under
          each test's “Observed result” write Full, Partial or Failure, with
          notes on what was wrong. This part involves manual, human grading.
        </p>

        {/* <p>
          Copy the rubric into the run folder, then manually grade every test
          using the version 1 outputs and the full paper, including the answer
          key. For Condition B, change the folder name.
        </p> */}

        <h4>2.5. Aided revibe, round 1 (verbatim)</h4>
        <p>
          Save a copy of your run folder so version 1 isn't lost. Then paste
          this into the same Claude Code session to send Claude your version 1
          grades.
        </p>
        <CodeBlock code={aided1} language='text' />
        <p>
          Run the updated code in Colab as before. This is <b>version 2</b>.
          Grade it the same way as 2.4, starting from a new blank copy of the
          rubric:
        </p>
        <CodeBlock code={copyRubric('v2')} language='bash' />
        {/* <p>
          Run this message. Use 2.2 if it crashes. This is "<b>version 2</b>".
          Grade it into <code>experiment_validation_v2_graded.md</code>.
        </p>
        <CodeBlock code={aided1} language='text' /> */}

        <h4>2.6. Aided revibe, round 2 (verbatim)</h4>
        <p>
          Save a copy of your run folder again. Then paste this, which sends
          Claude your version 2 grades.
        </p>
        <CodeBlock code={aided2} language='text' />
        <p>
          Run the updated code in Colab. This is <b>version 3</b>. Grade it one
          last time, then stop: Adar et al. used two aided rounds.
        </p>
        <CodeBlock code={copyRubric('v3')} language='bash' />

        <h4>2.7. Debrief</h4>
        <p>
          The answers show which details live only in the code, which is useful
          for failure analysis.
        </p>
        <CodeBlock code={debrief} language='text' />

        <h3>Scoring</h3>
        <div className='formula'>
          <span>revibeability =</span>
          <span className='fraction'>
            <span>2|full| + 1|partial| + 0|fail|</span>
            <span>2|all tests|</span>
          </span>
        </div>
        <p>
          Report R1 (unaided), R2 and R3 for each condition and run, and which
          tests are Full, Partial, or Failure.
        </p>
        <p>Then report finding-level outcomes:</p>
        <ul>
          <li>
            <b>Agreement with the paper's numbers:</b> exact matches, matches
            within 1 example, and mean absolute difference.
          </li>
          <li>
            <b>Conclusions:</b> whether the paper's main patterns and
            statistical conclusions still hold.
          </li>
        </ul>

        <h3>Potential Ideas to Consider</h3>
        <ul>
          <li>Compare the scores across conditions and rounds.</li>
          <li>
            Note which tests only passed with the authors' code or after
            feedback, since these point to details the paper may leave out.
          </li>
          <li>
            For Condition A, note whether the AI agent even chose to touch the
            repo it was given, or whether it just wrote itw own code.
          </li>
          <li>
            Note whether the revibe produced results consistent with the
            original paper.
          </li>
          <li>
            Keep in mind that a revibe shows how the results could have been
            produced, not how the authors produced them. With only one or two
            runs per condition, treat differences as suggestive.
          </li>
        </ul>

        {hasRepo && (
          <>
            <h2 id='scenario-b'>
              Scenario B: the research paper to be revibed did not publish an
              accompanying GitHub repo
            </h2>
            <p>
              Uncheck the repository box at the top of the page, and the steps
              will show Condition B only.
            </p>
          </>
        )}
      </main>
    </>
  );
};

export default Home;
