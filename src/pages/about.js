import React from 'react';
import '../styles/global.less';
import Header from '../components/header';
import Footer from '../components/footer';

const About = () => {
  return (
    <>
      <div className='dark-mode'>
        <Header />
        <div className='centered-text'>
          <h1>Mad Libs: A Revibing Framework</h1>
          <p className='paragraph'>
            An HCI project by{' '}
            <a
              href='https://github.com/valerieychu'
              style={{ color: '#8ab4f8' }}>
              Valerie Chu
            </a>{' '}
            and{' '}
            <a
              href='https://github.com/elenabai12'
              style={{ color: '#8ab4f8' }}>
              Elena Bai
            </a>{' '}
            for UCLA CS 269-2: Current Topics in AI: Communication with
            Computers.
          </p>
          <p className='paragraph'>
            Many research papers do not publish their code. This creates a black
            box between a paper’s methodology and its findings. We propose a
            prompting framework that allows a reviewer to revibe a paper’s code:
            reimplementing model experiments directly from research papers, with
            the aim of increasing understanding of what happens within the box.
          </p>
          <p className='paragraph'>
            The goal? To foster understand, through simulation, how a model’s
            experimental results could have been achieved.
          </p>
          <p className='paragraph'>
            Our framework adapts “Revibing Code from Papers: Reimplementing HCI
            Artifacts” (Adar et al. 2026) to create a revibing framework
            compatible for measurement/findings papers (instead of HCI
            artifacts).
          </p>
          <p className='paragraph'>
            Mad Libs: A Revibing Framework serves as a visual guide to walk
            researchers through the revibing process.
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
        </div>
        <Footer />
      </div>
    </>
  );
};

export default About;
