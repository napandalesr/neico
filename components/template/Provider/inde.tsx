"use client";

import { SessionProvider } from 'next-auth/react';
import React from 'react';
import { AuthTemplate } from '../AuthTemplate';
import { Provider } from 'react-redux';
import { store } from '@/store/index';

interface AuthTemplateProps {
  children: React.ReactNode;
}

export const SessionProvideTemplate: React.FC<AuthTemplateProps> = ({ children }) => {
  return (
    <Provider store={store}>
      <SessionProvider>
        <AuthTemplate>{children}</AuthTemplate>
      </SessionProvider>
    </Provider>
  );
};
