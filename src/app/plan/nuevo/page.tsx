import React from 'react';

import { NavBar } from '@/atoms/header';
import { NewPlanForm } from '@/organims/newPlanForm';

const NewPlanPage = () => {
  return <>
    <NavBar currentScreen='plan' />
    <NewPlanForm/>
  </>;
}

export default NewPlanPage;