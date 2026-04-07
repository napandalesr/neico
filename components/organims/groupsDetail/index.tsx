import { mockGroups } from '@/moks/users';
import { MoveLeft } from 'lucide-react';
import Link from 'next/link';
import React from 'react';

type GroupDetailProps  = {
  id: string;
}

export const GroupDetail = ({ id }: GroupDetailProps) => {
  const grupo = mockGroups.find(p => p.id === id);

  if (!grupo) {
    return <div>Grupo no encontrado</div>;
  }
  return <main className='flex flex-col bg-[var(--background-dark)] w-screen  h-[calc(100vh-4rem)]'>
    <div className="rounded-t-3xl p-4 h-16 flex items-center justify-between md:hidden">
      <Link href={'/plan'} className='flex h-full items-center gap-2'>
        <MoveLeft/>
      </Link>
    </div>
  </main>;
}
