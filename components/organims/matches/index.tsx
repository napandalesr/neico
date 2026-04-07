import React from 'react';

import { Heart } from 'lucide-react';
import Image from 'next/image';

import { mockChats, mockMatches } from '@/moks/users';

const Matches = () => {
  return <main className='flex flex-col bg-white w-screen  h-[calc(100vh-4rem)]'>
      <div className="rounded-t-3xl p-4 h-16 flex items-center justify-between md:hidden">
        <div className='flex h-full items-center gap-2'>
          <Image className='h-full w-min object-contain' src={'/logo-simple.png'} alt='logo' width={364} height={358}/>
          <h3 className='font-bold text-2xl'>Tus conexiones</h3>
        </div>
      </div>
      <section className='h-full flex flex-col gap-2 overflow-y-auto items-start px-4 md:p-8'>
        <section className='h-24'>
          <h2 className='font-bold text-lg mb-4'>Nuevos matches</h2>
          <section className='flex gap-2'>
            {
              mockMatches.map((match) => (<div key={match.userId} className="relative border-2 border-rose-500 h-20 w-20 max-w-md lg:max-w-lg rounded-full p-[2px] flex">
                <img
                  src={match.photo}
                  alt="Match"
                  className="w-full h-full object-cover rounded-full"
                />
                <Heart className='absolute bottom-0 right-0 w-6 h-6 text-white bg-rose-500 rounded-full p-1 border-2 border-white'/>
              </div>))
            }
          </section>
          <section className='mt-2'>
            {
              mockChats.map((chat) => (<div key={chat.userId} className='w-full flex items-center gap-4 py-2 border-b border-gray-200'>
                <div className="h-16 w-16 rounded-full overflow-hidden shrink-0">
                  <img
                    src={chat.photo}
                    alt="Chat"
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
                <div className="flex-1">
                  <section className='flex justify-between'>
                    <h3 className="font-bold">{chat.name}</h3>
                    <span className='text-lg text-gray-400'>{chat.lastMessage.time}</span>
                  </section>
                  <p className={`text-sm text-gray-600 ${chat.lastMessage.status === "received" ? "font-extrabold" : ""}`}>{chat.lastMessage.message}</p>
                </div>
              </div>))
            }
          </section>
        </section>
      </section>

  </main>;
}

export default Matches;