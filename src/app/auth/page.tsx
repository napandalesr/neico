import React from 'react';
7
import { ButtonGoogle } from '@/atoms/button/google';
import NeicoIntro from '@/atoms/NeicoIntro';

const AuthPage = () => {
  return <>
    <main className='relative flex min-h-screen w-full flex-col overflow-x-hidden'>
      <div className="relative w-full h-[50vh]">
        <div className="absolute inset-0 z-0">
          <div
            className="w-full h-full bg-center bg-no-repeat bg-cover flex flex-col justify-end"
            style={{
              backgroundImage: 'linear-gradient(to bottom, rgba(34, 16, 25, 0.2), rgba(34, 16, 25, 1)), url("/img-login.jpg")',
            }}>
          </div>
        </div>

        <div className="relative z-10 flex flex-col items-center justify-center h-full pt-16">
          <NeicoIntro/>
        </div>
        <div className="relative z-10 -mt-10 flex flex-col grow bg-[var(--background-dark)] rounded-t-3xl px-4 pt-8">
          <div className="max-w-120 mx-auto w-full">
            <h1 className="text-white tracking-tight text-[32px] font-bold leading-tight text-center pb-2">
              Encuentra tu chispa
            </h1>
            <p className="text-gray-300 text-base font-normal leading-normal pb-8 px-4 text-center">
              Conecta con personas que comparten tu vibra y valores.
            </p>
          </div>
          <div className="flex justify-center w-full">
            <div className="flex flex-1 gap-3 max-w-120 flex-col items-stretch py-3">
              <ButtonGoogle />
              <button className="flex min-w-21 cursor-pointer items-center justify-center gap-3 overflow-hidden rounded-full h-14 px-5 bg-[#1877F2] text-white text-base font-bold transition-all active:scale-95">
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"></path>
                </svg>
                <span className="truncate">Continuar con Facebook</span>
              </button>
              <button className="flex min-w-21 cursor-pointer items-center justify-center gap-3 overflow-hidden rounded-full h-14 px-5 bg-[var(--primary)] text-white text-base font-bold transition-all active:scale-95 shadow-lg shadow-[var(--primary)]/20">
                <span className="truncate">Continuar con Número de Teléfono</span>
              </button>
            </div>
          </div>
          <div className="mt-auto pb-10">
            <button className="w-full text-center group">
              <p className="text-[#c992ad] text-sm font-medium leading-normal pb-6 pt-2 hover:text-[var(--primary)] underline underline-offset-4">
                ¿Problemas para iniciar sesión?
              </p>
            </button>
            <p className="text-gray-500 text-xs text-center px-8 leading-relaxed">
              Al continuar, aceptas nuestros <a className="underline" href="#">Términos de Servicio</a> y nuestra <a className="underline" href="#">Política de Privacidad</a>.
            </p>
          </div>
        </div>
      </div>
    </main>
  </>;
}

export default AuthPage;