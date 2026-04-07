"use client";

import React from 'react';

import { Calendar, CalendarDays, Hand, HandIcon, MapPin, Move, MoveLeft, SlidersHorizontal } from 'lucide-react';
import Image from 'next/image';

import { formatRelativeDate } from '@/utils/date';
import { mockPlan } from '@/moks/users';
import Link from 'next/link';

type TicketDetailProps = {
  id: string;
}

export const TicketDetail = ({ id }: TicketDetailProps) => {
  const plan = mockPlan.find(p => p.id === id);

  if (!plan) {
    return <div>Plan no encontrado</div>;
  }

  return <main className='flex flex-col bg-[var(--background-dark)] w-screen  h-[calc(100vh-4rem)]'>
    <div className="rounded-t-3xl p-4 h-16 flex items-center justify-between md:hidden">
      <Link href={'/plan'} className='flex h-full items-center gap-2'>
        <MoveLeft/>
      </Link>
    </div>
    <section className='h-full flex flex-col gap-2 overflow-y-auto items-start justify-center p-4 md:p-8'>
      <section className='flex flex-col w-full'>
        <img src={plan.photo} alt={plan.organizer.name} className='h-60 w-full object-cover rounded-3xl' />
        <section className='bg-white -mt-8 rounded-3xl pt-4 shadow-lg'>
          <h3 className='font-bold text-3xl mx-4'>{plan.title}</h3>
          <p className='flex gap-2 mx-4'><CalendarDays /> {formatRelativeDate(plan.date)}, {plan.time}  {plan.distance}</p>
          <section className='flex relative mx-4'>
            {
              plan.users.map((user) => (<div key={user.id} className='mt-4 w-10 flex items-center gap-4'>
                <div className="h-14 w-14 rounded-full shrink-0">
                  <img src={user.photo} alt={user.name} className="h-full w-full border-2 border-white rounded-full" />
                </div></div>))
            }

          </section>
          <button className='flex bg-linear-to-r from-[#FF4D4F] to-[#c4274c] w-full rounded-2xl p-4 text-white justify-center gap-2 font-bold mt-2'>!Me apunto¡ <HandIcon /></button>
        </section>
        <section className='mt-4'>
          <h4 className='font-bold text-xl'>Sobre el Plan</h4>
          <p>{plan.description}</p>
        </section>
      </section>
    </section>
  </main>;
}
