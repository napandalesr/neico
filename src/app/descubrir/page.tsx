import { NavBar } from '@/atoms//header';
import { Discover } from '@/organims/discover';
import React from 'react';

const DescubrirPage = () => {
  return (<>
    <NavBar currentScreen='descubrir'/>
    <Discover/>
  </>);
}

export default DescubrirPage;