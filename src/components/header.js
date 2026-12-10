import React, { useEffect, useState } from 'react';
import '../styles/header.less';
import { navigate } from 'gatsby';

const Header = () => {
  return (
    <header className='header'>
      <div className='header-name-position'>
        <button className='header-name' onClick={() => navigate('/')}>
          UCLA CS 269: Current Topics in AI: Communication with Computers
        </button>
      </div>
      <div className='header-buttons'>
        <button className='view-this-project' onClick={() => navigate('/about')}>
          About this project
        </button>
      </div>
    </header>
  );
};

export default Header;
