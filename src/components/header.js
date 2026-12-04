import React, { useEffect, useState } from 'react';
import '../styles/header.less';
import { navigate } from 'gatsby';

const Header = () => {
  return (
    <header className='header'>
      <div className='header-name-position'>
        <button className='header-name' onClick={() => navigate('/')}>
          by Valerie Chu and Elena Bai
        </button>
      </div>
      <div className='header-buttons'>
        <button className='me' onClick={() => navigate('/about')}>
          About this project
        </button>
      </div>
    </header>
  );
};

export default Header;
