"use client"

import React from 'react';

import { useParams } from 'next/navigation';

import { TicketDetail } from '@/organims/tikectDetail';
import { NavBar } from '@/atoms/header';

const GrupoDetailPage = () => {
  const { id } = useParams<{ id: string }>();

  if (!id) {
    return <>Ha ocurrido un error</>;
  }

  return <>
    <NavBar currentScreen='plan' />
    <TicketDetail id={id} />
  </>;
}

export default GrupoDetailPage;