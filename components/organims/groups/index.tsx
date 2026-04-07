import React from 'react';

import Image from 'next/image';
import { Search, Users } from 'lucide-react';
import { mockGroups } from '@/moks/users';

const Groups = () => {
  return <main className='flex flex-col bg-[var(--background-dark)] w-screen  h-[calc(100vh-4rem)]'>
      <div className="rounded-t-3xl p-4 h-16 flex items-center justify-between md:hidden">
        <div className='flex h-full items-center gap-2'>
          <Image className='h-full w-min object-contain' src={'/logo-simple.png'} alt='logo' width={364} height={358}/>
          <h3 className='font-bold text-2xl'>Grupos</h3>
        </div>
        <button
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <Search className="w-6 h-6 text-gray-600" />
        </button>
      </div>
      <section className='h-full flex flex-wrap gap-2 overflow-y-auto items-start justify-center'>
        {
          mockGroups.map((group, index) => (<div key={index} className="w-[48%] relative h-72 max-w-md lg:max-w-lg rounded-2xl flex overflow-hidden border border-gray-200">
            <img
              src={group.photo}
              alt={group.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-black to-transparent p-4">
              <h4 className="text-white font-bold text-lg">{group.name}</h4>
              <p className="text-white text-sm flex gap-1 justify-center"><Users className="w-4 h-4 mr-1 inline" /> {group.membersCount} Miembros</p>
            </div>
          </div>))
        }
      </section>
  </main>;
}

export default Groups;