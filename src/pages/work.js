import React from 'react';
import '../styles/global.less';
import Header from '../components/header';
import Footer from '../components/footer';
import divider from '../images/divider.svg';
import ProjectCard from '../components/projectcard';

const Work = () => {
  return (
    <>
      <Header />
      <div className='centered-text'>
        <h1>Work</h1>

        <h2 className='h2'>
          <span
            className='heart'
            style={{ color: '#b76e79', fontSize: '16px' }}>
            &#9829;
          </span>{' '}
          Data + Design + Code{' '}
          <span
            className='heart'
            style={{ color: '#b76e79', fontSize: '16px' }}>
            &#9829;
          </span>
        </h2>
        <h2 className='paragraph' style={{ margin: '1rem 0' }}>
          <em>~ Creating digital products that tell a story ~</em>
        </h2>
        <p className='paragraph'>
          From creating designs and coding products to streamline the workflow
          of NASA's wind tunnel facility managers, to building components and
          adding product features that enhance one of the San Francisco
          Chronicle's biggest investigative series of the year, my work has
          always been about finding a way to tell a story that needs to be told.
        </p>
        
      </div>
      <Footer />
    </>
  );
};

export default Work;
