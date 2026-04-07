"use client";

import React from 'react';

import { NavBar } from '@/atoms//header';
import { signOut } from 'next-auth/react';
import { Profile } from '@/organims/profile';

const PerfilPage = () => {
  return (<>
    <NavBar currentScreen='perfil' />
    <Profile/>
    Perfil
    <button onClick={() => signOut()}>
      Cerrar sesión
    </button>
  </>);
}

export default PerfilPage;