import { NavBar } from '@/atoms//header';
import Matches from '@/organims/matches';
import React from 'react';

const MatchesPage = () => {
  return (<>
    <NavBar currentScreen='matches'/>
    <Matches/>
  </>);
}

export default MatchesPage;