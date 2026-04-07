import { UserResponseType } from '@/types/user';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import React from 'react';

type PhotoNavigationButtonsProps = {
  prevPhoto: () => void,
  nextPhoto: () => void,
  userDiscover: UserResponseType,
  currentPhoto: number,
  currentIndex: number,
}

export const PhotoNavigationButtons = ({
  currentIndex,
  currentPhoto,
  nextPhoto,
  prevPhoto,
  userDiscover
}: PhotoNavigationButtonsProps) => {
  return (<>
    <button
      onClick={prevPhoto}
      className="absolute left-2 top-1/2 -translate-y-1/2 w-24 h-1/2 -mt-6 bg-black/30 hover:bg-black/50 rounded-full flex items-center justify-center text-white transition-all opacity-0 hover:opacity-100"
      disabled={currentPhoto === 0 || !userDiscover}
    >
      <ChevronLeft className="w-6 h-6" />
    </button>
    <button
      onClick={nextPhoto}
      className="absolute right-2 top-1/2 -translate-y-1/2 w-24 h-1/2 -mt-6 bg-black/30 hover:bg-black/50 rounded-full flex items-center justify-center text-white transition-all opacity-0 hover:opacity-100"
      disabled={!userDiscover || currentPhoto === userDiscover.photos.length - 1}
    >
      <ChevronRight className="w-6 h-6" />
    </button>
  </>);
}