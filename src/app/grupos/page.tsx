import { NavBar } from '@/atoms/header';
import Groups from '@/organims/groups';
import React from 'react';

const GruposPage = () => {
  return <>
    <NavBar currentScreen='grupos'/>
    <Groups/>
  </>;
}

export default GruposPage;