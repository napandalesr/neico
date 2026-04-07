"use client";

import React, { useState } from 'react';

import { useDiscover } from '@/hook/queries/useDiscover';
import { UserResponseType } from '@/types/user';
import { DetailProfile } from './detailProfile';
import { DiscoverProfile } from './profiles';
import { NotProfiles } from './notProfiles';
import { useAppSelector } from '@/hook/store/useAppDispatch';

export const Discover = () => {
  const { data: user } = useAppSelector((state) => state.user);
  const [userDetail, setUserDetail] = useState<UserResponseType | undefined>(undefined);

  const { userDiscover, currentIndex, currentPhoto, nextPhoto, prevPhoto } = useDiscover();

  const viewProfile = (user: UserResponseType) => {
    setUserDetail(user);
  }

  if (!userDiscover) return <>Cargando...</>
  if (userDiscover.length === 0 || !user) return <NotProfiles/>

  return <>
    {
      userDetail ?
        <DetailProfile
          currentIndex={currentIndex}
          currentPhoto={currentPhoto}
          nextPhoto={nextPhoto}
          prevPhoto={prevPhoto}
          userDetail={userDetail} />
        : <DiscoverProfile
          currentIndex={currentIndex}
          currentPhoto={currentPhoto}
          nextPhoto={nextPhoto}
          prevPhoto={prevPhoto}
          viewProfile={viewProfile}
          userDiscover={userDiscover} />
    }
  </>;
}
