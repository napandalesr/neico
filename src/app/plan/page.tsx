import { NavBar } from '@/atoms//header';
import { Ticket } from '@/organims/tikect';
import React from 'react';

const PlanPage = () => {
  return (<>
    <NavBar currentScreen='plan'/>
    <Ticket/>
  </>);
}

export default PlanPage;