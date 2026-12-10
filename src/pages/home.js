import React, { useState, useEffect } from 'react';
import '../styles/global.less';
import '../styles/home.less';
import flow from '../images/flow.png';
import CodeBlock from "../components/codechunk";
import Ex20 from "!!raw-loader!../snippets/20.txt"

const Home = () => {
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
            <br></br>
            <h3 className='h4'>by Elena Bai and Valerie Chu</h3>

            {/* <img src={blobpink} alt='A pink blob.' className='pink-blob' />
            <img src={blobblue} alt='A blue blob.' className='blue-blob' />
            <img src={blobgreen} alt='A green blob.' className='green-blob' /> */}
          </div>

          {/* Section 2:  Today's Digest*/}
          {/* <div className='blob'> */}
          <div className='centered-text'>
            <br></br>
            <br></br>
            <br></br>
            <br></br>
            <br></br>
            <br></br>
            <h1 className='h1'>How this works</h1>
            <p>An HCI project by Elena Bai and Valerie Chu.</p>
            <p>
              (UCLA CS 269-2: Current Topics in AI: Communication with
              Computers)
            </p>
            <p>
              Many research papers do not publish their code. This creates a
              black box between a paper’s methodology and its findings. We
              propose a prompting framework that allows a reviewer to revibe a
              paper’s code: reimplementing model experiments directly from
              research papers, with the aim of increasing understanding of what
              happens within the box.
            </p>
            <p>
              The goal? To foster understand, through simulation, how a model’s
              experimental results could have been achieved.
            </p>
            <p>
              Our framework adapts “Revibing Code from Papers: Reimplementing
              HCI Artifacts” [(Adar et al.
              2026)](https://arxiv.org/pdf/2608.00450) to create a revibing
              framework compatible for measurement/findings papers (instead of
              HCI artifacts).
            </p>
            <p>
              <b><i>Mad Libs: A Revibing Framework</i> serves as a visual guide to walk
              researchers through the revibing process.</b>
            </p>
            <p>
              There are two scenarios. In Scenario A, the research paper
              published an accompanying GitHub repo. In Scenario B, the research
              paper did not. This project starts by outlining how to create a
              revibe within Scenario A. For guidance on Scenario B, skip to the
              accompanying section below.
            </p>
            <h2>
              Scenario A: the research paper to be revibed published an
              accompanying GitHub repo. 
            </h2>
            <p>
              Under Scenario A, we make two Conditions.
            </p>
            <p>
              Condition A - The model has access to the authors’ source code,
              the paper, and the dataset.
            </p>
            <p>
              Condition B - The model has access to only the paper and the
              dataset.
            </p>

            <CodeBlock code="" language="text" />
            <CodeBlock code={Ex20} language="text" />

            {/* <h3 className='h3'>Breakfast</h3>
            <FoodEntryBox
              placeholder='Breakfast today was ...'
              value={entry.breakfast}
              onChange={updateField('breakfast')}
              backgroundColor='#FFA3AF'
            /> */}
            {/* <img
              src={blobpink}
              alt='A pink blob.'
              className='todays-digest-pink-blob'
            /> */}
          </div>
        </div>
      </div>
      {/* </div> */}
    </>
  );
};

export default Home;
