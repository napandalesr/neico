import Image from "next/image"
import { Search, SlidersHorizontal, TreePine } from "lucide-react"

export const NotProfiles = () => {
  return (<main className="flex flex-col bg-[var(--background-dark)] w-screen  h-[calc(100vh-4rem)]">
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
    <section className='relative flex-1 px-8 flex flex-col items-center justify-center text-center space-y-8'>
      <div className="relative">
        <div className="w-48 h-48 rounded-full bg-[var(--primary)]/10 flex items-center justify-center">
          <TreePine className="w-40 h-40 text-[var(--primary)] text-8xl opacity-40" />
        </div>
        <div className="absolute -bottom-2 -right-2 w-16 h-16 rounded-full bg-[var(--background-dark)] border-4 border-background-dark flex items-center justify-center">
          <Search className="text-4xl text-[var(--primary)]" />
        </div>
      </div>
      <div className="space-y-3">
        <h1 className="text-2xl font-bold text-white">No hay más personas cerca de ti</h1>
        <p className="text-slate-400 text-base leading-relaxed">
          Prueba a ampliar tus filtros para conocer a más gente increíble
        </p>
      </div>
      <button className="w-full max-w-xs bg-[var(--primary)] hover:bg-[var(--primary)]/90 text-white font-bold py-4 px-8 rounded-full shadow-lg shadow-[var(--primary)]/20 transition-all active:scale-95">
        Modificar Filtros
      </button>
    </section>
  </main>)
}