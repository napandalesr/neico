"use client";

import React, { useState } from 'react';

import { Heart, MapPin, SlidersHorizontal, X } from 'lucide-react';
import Image from 'next/image';
import { calculateAge } from '@/utils/date';
import { formatName } from '@/utils/user';
import { PhotoNavigationButtons } from '@/molecules/photoNavigationButtons';
import { UserResponseType } from '@/types/user';
import { ApiUrl } from '@/types/api-call';

type DiscoverProfileProps = {
  prevPhoto: () => void,
  nextPhoto: () => void,
  viewProfile: (user: UserResponseType) => void,
  userDiscover: UserResponseType[],
  currentPhoto: number,
  currentIndex: number,
}

export const DiscoverProfile = ({
  userDiscover,
  currentIndex,
  currentPhoto,
  nextPhoto,
  prevPhoto,
  viewProfile
}: DiscoverProfileProps) => {
  const [animating, setAnimating] = useState(false);

  return <main className='flex flex-col bg-[var(--background-dark)] w-screen h-[calc(100vh-4rem)]'>
    <div className="rounded-t-3xl p-4 h-16 flex items-center justify-between md:hidden">
      <div className='flex h-full items-center gap-2'>
        <Image className='h-full w-min object-contain' src={'/logo-simple.png'} alt='logo' width={364} height={358} />
        <h3 className='font-bold text-2xl text-white'>Descubre</h3>
      </div>
      <button
        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
      >
        <SlidersHorizontal className="w-6 h-6 text-gray-600" />
      </button>
    </div>
    <section className='flex-1 h-full flex items-center justify-center p-4 md:p-8'>
      <div className="w-full h-full max-w-md lg:max-w-lg">
        <div
          className={`relative h-full bg-white rounded-2xl shadow-2xl overflow-hidden transition-all duration-300 ${animating ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
            }`}
        >
          {/* Photo Section */}
          <div className="relative h-full bg-gray-200">
            <img
              src={ApiUrl + userDiscover[currentIndex]?.photos?.[currentPhoto]?.url}
              alt={userDiscover[currentIndex]?.name}
              className="w-full h-full object-cover"
            />

            {/* Photo Navigation Dots */}
            {userDiscover[currentIndex]?.photos && userDiscover[currentIndex].photos.length > 1 && (
              <div className="absolute top-4 left-0 right-0 flex gap-1 px-4">
                {userDiscover[currentIndex].photos.map((_, index) => (
                  <div
                    key={index}
                    className={`flex-1 h-1 rounded-full transition-all border-[1px]  ${index === currentPhoto ? 'bg-white border-gray-500' : 'bg-white/20 border-gray-300'
                      }`}
                  />
                ))}
              </div>
            )}

            {/* Botones de navegación invisible */}
            {userDiscover[currentIndex]?.photos && userDiscover[currentIndex].photos.length > 1 && (
              <PhotoNavigationButtons
                currentIndex={currentIndex}
                currentPhoto={currentPhoto}
                nextPhoto={nextPhoto}
                prevPhoto={prevPhoto}
                userDiscover={userDiscover[currentIndex]}
              />
            )}

            {/* Info Badge */}
            <section onClick={() => viewProfile(userDiscover[currentIndex])} className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-black/70 to-transparent p-4">
              <button>
                <h2 className="text-white text-3xl mb-1 font-bold text-left">
                  {formatName(userDiscover[currentIndex]?.name)}, {calculateAge(userDiscover[currentIndex]?.birthDate ?? '')}
                </h2>
                <div className="flex items-center gap-2 text-white/90 text-sm ">
                  <MapPin className="w-4 h-4" />
                  {<span>5 km de distancia</span>}
                </div>
              </button>
              <div className="flex items-center justify-center gap-4">
                <button
                  className="w-16 h-16 bg-white rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-transform active:scale-95"
                >
                  <X className="w-8 h-8 text-red-500" />
                </button>

                <section
                  className="w-20 h-20 bg-rose-500 rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-transform active:scale-95"
                >
                  <Heart className="w-10 h-10 text-white fill-white" />
                </section>
              </div>
            </section>
          </div>
        </div>
      </div>
    </section>
  </main>;
}
