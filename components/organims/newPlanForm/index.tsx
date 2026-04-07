import React from 'react';

export const NewPlanForm = () => {
  return <main className='flex flex-col bg-[var(--background-dark)] w-screen  h-[calc(100vh-4rem)]'>

    <section className="mt-6">
      <h3 className="text-xl font-bold leading-tight mb-4">Detalles del Plan</h3>
      <div className="mb-5">
        <label className="block mb-2">
          <p className="text-sm font-semibold opacity-70 ml-1">Título del Plan</p>
        </label>
        <div className="relative">
          <input className="w-full h-14 rounded-2xl border-none bg-white dark:bg-white/5 focus:ring-2 focus:ring-primary text-base px-5 placeholder:opacity-40" placeholder="Ej: Unas cañas al atardecer" type="text" />
        </div>
      </div>
      <div className="mb-5">
        <label className="block mb-2">
          <p className="text-sm font-semibold opacity-70 ml-1">Descripción</p>
        </label>
        <textarea className="w-full min-h-32 rounded-2xl border-none bg-white dark:bg-white/5 focus:ring-2 focus:ring-primary text-base p-5 placeholder:opacity-40 resize-none" placeholder="Cuéntanos qué tienes pensado..."></textarea>
      </div>
    </section>
  </main>;
}
