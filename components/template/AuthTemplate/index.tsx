"use client";

import { useLogout } from '@/hook/behavior/useLogout';
import { useAuth } from '@/hook/mutation/useAuth';
import { UserType } from '@/types/user';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import React, { useEffect, useRef } from 'react';

interface AuthTemplateProps {
  children: React.ReactNode;
}

export const AuthTemplate: React.FC<AuthTemplateProps> = ({ children }) => {
  const { handleLogin } = useAuth();
  const { data: session, status } = useSession();
  const router = useRouter();
  const countRef = useRef(0);

  useEffect(() => {
    const init = async () => {

      if (session) {
        const user = await handleLogin(session?.user as UserType, session?.accessToken as string);

        if (!user || Object.keys(user).length === 0) {
          router.push('/registro');
          return;
        }
        if (user.status === 401) {
          router.push('/auth');
          return;

        }
        else if (location.pathname === '/' || location.pathname === '/registro') {
          router.push('/descubrir');
          return;
        }
      } else {
        countRef.current++;
        if (countRef.current === 3)
          useLogout();
      }
    };

    if (status === "unauthenticated") {
      router.push('/auth');
    }

    init();
  }, [session]);

  if (status === "loading") return <p>Cargando...</p>

  return (
    <>{children}</>
  );
};