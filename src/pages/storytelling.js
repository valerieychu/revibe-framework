import React from 'react';
import '../styles/global.less';
import Header from '../components/header';
import Footer from '../components/footer';
import divider from '../images/divider.svg';
import ProjectCard from '../components/projectcard';
import HorizontalGallery from '../components/horizontalgallery';
import SlideshowCard from '../components/slideshowcard';

const Storytelling = () => {
  return (
    <>
      <Header />
      <div className='centered-text'>
        <h1>Storytelling</h1>
        <h2 className='h2'>
          {/* <span
            className='heart'
            style={{ color: '#b76e79', fontSize: '16px' }}>
            &#9829;
          </span>{' '} */}
          Reporting | Data Science | Data Visualization | Photojournalism |
          Design | Video | UI/UX | Languages
          {/* {' '}
          <span
            className='heart'
            style={{ color: '#b76e79', fontSize: '16px' }}>
            &#9829;
          </span> */}
        </h2>
        <img src={divider} alt='divider' className='divider' />

      </div>
      <Footer />
    </>
  );
};

export default Storytelling;
