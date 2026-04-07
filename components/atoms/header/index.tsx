import React from 'react';

import { Flame, MessageCircle, Ticket, User, Users } from 'lucide-react';
import Link from 'next/link';

import { Screen } from '@/types/navBar';


interface NavBarProps {
  currentScreen: Screen;
}

export const NavBar = ({
  currentScreen
}: NavBarProps) => {
  const navItems = [
    { screen: 'plan' as Screen, icon: Ticket, label: 'Planes' },
    { screen: 'descubrir' as Screen, icon: Flame, label: 'Descubrir' },
    { screen: 'matches' as Screen, icon: MessageCircle, label: 'Matches' },
    { screen: 'grupos' as Screen, icon: Users, label: 'Grupos' },
    { screen: 'perfil' as Screen, icon: User, label: 'Perfil' },
  ];

  return (
    <>
      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-[var(--background-dark)] border border-gray-200 z-10">
        <div className="flex items-center justify-around h-16">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentScreen === item.screen;
            
            return (
              <Link
                href={`/${item.screen}`}
                key={item.screen}
                className={`flex flex-col items-center justify-center flex-1 h-full transition-colors ${
                  isActive ? 'text-rose-500' : 'text-gray-500'
                }`}
              >
                <Icon className={`w-6 h-6 ${isActive && item.screen === 'descubrir' ? 'fill-rose-500' : ''}`} />
                <span className="sr-only">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Desktop Side Navigation */}
      <nav className="hidden md:block fixed left-0 top-0 bottom-0 w-20 bg-white border-r border-gray-200 z-10">
        <div className="flex flex-col items-center py-6 h-full">
          {/* Logo */}
          <div className="mb-8">
            <div className="w-12 h-12 bg-linear-to-br from-rose-500 to-pink-600 rounded-xl flex items-center justify-center">
              <Flame className="w-7 h-7 text-white fill-white" />
            </div>
          </div>

          {/* Nav Items */}
          <div className="flex-1 flex flex-col gap-4">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentScreen === item.screen;
              
              return (
                <Link
                  key={item.screen}
                  href={item.screen}
                  className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
                    isActive 
                      ? 'bg-rose-500 text-white' 
                      : 'text-gray-500 hover:bg-gray-100'
                  }`}
                  title={item.label}
                >
                  <Icon className={`w-6 h-6 ${isActive && item.screen === 'descubrir' ? 'fill-white' : ''}`} />
                </Link>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Desktop Content Spacer */}
      <div className="hidden md:block w-20" />
    </>
  );
}
