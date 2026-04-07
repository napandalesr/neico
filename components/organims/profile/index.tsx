import { useLogout } from '@/hook/behavior/useLogout';
import { useAppSelector } from '@/hook/store/useAppDispatch';
import { ApiUrl } from '@/types/api-call';
import { calculateAge } from '@/utils/date';
import { formatName } from '@/utils/user';
import { ArrowLeft, Bell, Camera, ChevronRight, HeartHandshake, Lightbulb, Lock, LogOut, MapPin, Settings } from 'lucide-react';
import React, { useRef, useState } from 'react';

export const Profile = () => {
  const profileInputRef = useRef<HTMLInputElement>(null);
  const [profilePreview, setProfilePreview] = useState<string>('');
  const { data: user } = useAppSelector((state) => state.user);

  const handleProfilePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        alert('Por favor selecciona una imagen válida');
        return;
      }

      if (file.size > 10 * 1024 * 1024) {
        alert('La imagen es demasiado grande. Máximo 10MB');
        return;
      }

      const url = URL.createObjectURL(file);
      setProfilePreview(url);

      const event = {
        target: {
          name: 'profilePhoto',
          value: file
        }
      } as unknown as React.ChangeEvent<HTMLInputElement>;
      //onChange(event);
    }
  };

  if (!user) return <div className="bg-[var(--background-dark)] w-screen h-[calc(100vh-5rem)] flex items-center justify-center">Cargando...</div>;

  return <main className='bg-[var(--background-dark)] flex flex-col border w-screen pb-16'>
    <div className="flex items-center p-4 pb-2 justify-between sticky top-0 z-40 text-white">
      <div className="text-[var(--primary)] flex size-12 shrink-0 items-center justify-start cursor-pointer">
        <ArrowLeft />
      </div>
      <h2 className=" text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">Mi Perfil</h2>
      <div className="flex items-center justify-end gap-1">
        <label className="flex cursor-pointer items-center justify-center rounded-full h-12 w-10 bg-transparent text-[var(--primary)]/70 hover:text-[var(--primary)] transition-colors">
          <Lightbulb />
        </label>
        <button className="flex cursor-pointer items-center justify-center rounded-full h-12 w-10 bg-transparent text-[var(--primary)] p-0">
          <Settings />
        </button>
      </div>
    </div>
    <div className="flex p-4 items-center justify-center flex-col gap-6">
      <div className="flex w-full flex-col gap-4 items-center">
        <div className="flex gap-4 flex-col items-center relative">
          <div className="relative group">
            <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full min-h-[calc(100vw-8rem)] w-[calc(100vw-8rem)] border-4 border-primary/20 shadow-xl"
              style={{ backgroundImage: `url(${ApiUrl}${user?.profilePhoto})` }}></div>
          </div>
          <div className="absolute bottom-0 right-0 bg-[var(--primary)] p-2 rounded-full border-4 border-background-dark cursor-pointer" >

            <input
              ref={profileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="hidden"
            />
            <button onClick={() => profileInputRef.current?.click()}>
              <Camera className="text-white text-sm" />
            </button>
          </div>
        </div>
        <div className="flex flex-col items-center justify-center">
          <div className="flex items-center gap-2">
            <p className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] text-center">{formatName(user?.name)}, {calculateAge(user?.birthDate ?? '')}</p>
          </div>
          <p className="text-[#c992ad] text-base font-normal leading-normal text-center flex items-center gap-1">
            <MapPin className="text-sm" /> New York, NY
          </p>
        </div>
      </div>
      <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 px-6 bg-[var(--primary)]/20 text-[var(--primary)] text-sm font-bold leading-normal tracking-[0.015em] w-full max-w-[200px]">
        <span className="truncate">Editar Perfil</span>
      </button>
    </div>
    <div className="flex flex-col gap-3 p-4 mx-4 bg-[var(--surface-dark)] rounded-xl border border-[var(--primary)]/10">
      <div className="flex gap-6 justify-between">
        <p className="text-white text-base font-medium leading-normal">Perfil completado</p>
        <p className="text-[var(--primary)] text-sm font-bold leading-normal">85%</p>
      </div>
      <div className="rounded-full bg-[#67324d] overflow-hidden">
        <div className="h-2 rounded-full bg-[var(--primary)] w-[85%]"></div>
      </div>
      <p className="text-[#c992ad] text-xs font-normal leading-normal">Añade una biografía para llegar al 100% y obtener el doble de matches</p>
    </div>

    <h3 className="text-white text-lg font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-6">Sobre mí</h3>
    <div className="px-4">
      <div className="bg-[var(--surface-dark)] p-4 rounded-xl border border-[var(--primary)]/5">
        <p className="text-gray-300 text-sm leading-relaxed italic">
          "{user?.bio || 'No hay biografía disponible'}"
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {
            user?.interests.map((interest, index) => (
              <span key={index} className="px-3 py-1 bg-[var(--primary)]/20 text-[var(--primary)] rounded-full text-xs font-semibold">{interest?.interest?.label}</span>
            ))
          }
        </div>
      </div>
    </div>

    {
      user.relationshipType && <>
      <h3 className="text-white text-lg font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-6">Busco</h3>
    <div className="px-4">
      <div className="flex items-center gap-4 bg-[var(--surface-dark)] p-4 rounded-xl border border-[var(--primary)]/5">
        <div className="w-12 h-12 rounded-full bg-[var(--primary)]/10 flex items-center justify-center">
          <HeartHandshake className="text-[var(--primary)]"/>
        </div>
        <div className="flex-1">
          <p className="text-white font-bold text-sm">{user.relationshipType.label}</p>
          {/*<p className="text-gray-400 text-xs">Abierto a ver qué pasa</p>*/}
        </div>
        <ChevronRight className="text-gray-400" />
      </div>
    </div>
      </>
    
    }

    <h3 className="text-white text-lg font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-6">Cuenta</h3>
    <div className="px-4 space-y-1">
      {/*<div className="flex items-center justify-between p-4 bg-[var(--surface-dark)] rounded-xl border border-[var(--primary)]/5 cursor-pointer">
        <div className="flex items-center gap-3">
          <Bell className="text-gray-400" />
          <span className="text-white text-sm font-medium">Notificaciones</span>
        </div>
        <ChevronRight className="text-gray-400" />
      </div>*/}
      <div className="flex items-center justify-between p-4 bg-[var(--surface-dark)] rounded-xl border border-[var(--primary)]/5 cursor-pointer">
        <div className="flex items-center gap-3">
          <Lock className="text-gray-400" />
          <span className="text-white text-sm font-medium">Privacidad</span>
        </div>
        <ChevronRight className="text-gray-400" />
      </div>
      <div className="flex items-center justify-between p-4 bg-[var(--surface-dark)] rounded-xl border border-[var(--primary)]/5 cursor-pointer">
        <button type='button' onClick={() => useLogout()} className="flex items-center gap-3">
          <LogOut className="text-red-500" />
          <span className="text-red-500 text-sm font-bold">Cerrar sesión</span>
        </button>
      </div>
    </div>
  </main >;
}
