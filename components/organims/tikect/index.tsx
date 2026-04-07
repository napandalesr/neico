"use client";

import React from 'react';

import { Calendar, MapPin, Plus, SlidersHorizontal } from 'lucide-react';
import Image from 'next/image';

import { formatRelativeDate } from '@/utils/date';
import { mockPlan } from '@/moks/users';
import Link from 'next/link';

export const Ticket = () => {

  return <main className='flex flex-col bg-[var(--background-dark)] w-screen  h-[calc(100vh-4rem)]'>
    <div className="rounded-t-3xl p-4 h-16 flex items-center justify-between md:hidden">
      <div className='flex h-full items-center gap-2'>
        <Image className='h-full w-min object-contain' src={'/logo-simple.png'} alt='logo' width={364} height={358} />
        <h3 className='font-bold text-2xl'>Planes</h3>
      </div>
      <button
        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
      >
        <SlidersHorizontal className="w-6 h-6 text-gray-600" />
      </button>
    </div>
    <section className='h-full flex flex-col gap-2 overflow-y-auto items-start justify-center p-4 md:p-8'>
      {
        mockPlan.map((plan) => (<Link href={`plan/${plan.id}`} className="w-full relative h-60 max-w-md lg:max-w-lg rounded-2xl flex overflow-hidden">
          <img
            src={plan.photo}
            alt={plan.organizer.name}
            className="w-full h-full object-cover brightness-40"
          />
          <section className='absolute bottom-0 left-0 p-3 flex flex-col gap-1 text-white'>
            <h3 className='font-bold text-4xl mb-1'>{plan.organizer.name}</h3>
            <h3 className='font-bold text-2xl'>{plan.title}</h3>
            <p className='flex gap-2'><Calendar /> {formatRelativeDate(plan.date)}, {plan.time}</p>
            <p className='flex gap-2'><MapPin /> {plan.location}</p>
          </section>
        </Link>))
      }
    </section>

    <Link href="/plan/nuevo" className="fixed bottom-24 right-6 size-14 bg-[var(--primary)] text-white rounded-full flex items-center justify-center shadow-2xl shadow-[var(--primary)]/40 active:scale-90 transition-transform z-40">
      <Plus className="w-8 h-8 font-extrabold" />
    </Link>
  </main>;
}
