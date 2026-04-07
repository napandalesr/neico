import { PhotoNavigationButtons } from '@/molecules/photoNavigationButtons';
import { ApiUrl } from '@/types/api-call';
import { UserResponseType } from '@/types/user';
import { calculateAge } from '@/utils/date';
import { formatName } from '@/utils/user';
import { Baby, BriefcaseBusiness, Cigarette, CigaretteOff, GraduationCap, Heart, MapPin, Martini, VenusAndMars } from 'lucide-react';
import React from 'react';

type DetailProfileProps = {
  prevPhoto: () => void,
  nextPhoto: () => void,
  userDetail: UserResponseType,
  currentPhoto: number,
  currentIndex: number,
}

export const DetailProfile = ({
  userDetail,
  currentIndex,
  currentPhoto,
  nextPhoto,
  prevPhoto,
}: DetailProfileProps) => {
  return <main className='bg-[var(--background-dark)] flex flex-col border  w-screen  h-[calc(100vh-4rem)]'>
    <section className='flex-1 flex-col h-full flex overflow-y-auto no-scrollbar pb-32'>
      <div className="relative h-[60vh] bg-gray-200 shrink-0">
        <img
          src={ApiUrl + userDetail?.photos?.[currentPhoto]?.url}
          alt={userDetail?.name}
          className="w-full h-full object-cover"
        />

        {/* Photo Navigation Dots */}
        {userDetail?.photos && userDetail.photos.length > 1 && (
          <div className="absolute top-4 left-0 right-0 flex gap-1 px-4">
            {userDetail.photos.map((_, index) => (
              <div
                key={index}
                className={`flex-1 h-1 rounded-full transition-all border-[1px]  ${index === currentPhoto ? 'bg-white border-gray-500' : 'bg-white/20 border-gray-300'
                  }`}
              />
            ))}
          </div>
        )}

        {/* Botones de navegación invisible */}
        {userDetail?.photos && userDetail.photos.length > 1 && (
          <PhotoNavigationButtons
            currentIndex={currentIndex}
            currentPhoto={currentPhoto}
            nextPhoto={nextPhoto}
            prevPhoto={prevPhoto}
            userDiscover={userDetail}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent"></div>
      </div>

      <section className="p-6 -mt-12 relative z-10 rounded-t-3xl bg-[var(--background-dark)]">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2 text-white">
            <h1 className="text-4xl font-bold">{formatName(userDetail?.name)}, {calculateAge(userDetail?.birthDate ?? '')}</h1>
          </div>
        </div>
        {
          userDetail.occupation && <div className="flex items-center gap-2 text-[#c992ad]">
            <BriefcaseBusiness />
            <p className="text-base font-medium">{userDetail.occupation}</p>
          </div>
        }
        <div className="flex items-center gap-2 text-[#c992ad]">
          <MapPin />
          <p className="text-base font-medium">A 3 km de distancia • Cali</p>
        </div>
        {
          userDetail.bio &&
          <div className="mt-6">
            <h3 className="text-white text-lg font-bold leading-tight tracking-tight mb-2">Sobre mí</h3>
            <p className="text-white/80 text-base font-normal leading-relaxed">
              {userDetail.bio} ✨
            </p>
          </div>
        }
        {
          userDetail.relationshipType && <div className="flex items-center mt-2 gap-4 rounded-full bg-[var(--primary)]/10 border border-[var(--primary)]/20 p-4">
            <div className="flex size-12 items-center justify-center rounded-full bg-[var(--primary)] text-white">
              <Heart />
            </div>

            <div>
              <p className="text-xs uppercase tracking-widest text-[var(--primary)] font-bold">BUSCO</p>
              <p className="text-white font-semibold">
                {userDetail.relationshipType.label}
              </p>
            </div>
          </div>
        }

        <div className="my-6">
          <h3 className="text-white text-lg font-bold leading-tight tracking-tight mb-2">Estilo de vida</h3>
        </div>

        <section className='flex flex-wrap gap-2'>
          {
            userDetail.smokes && <div className="flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-4 py-2 w-max">
              <Cigarette className="text-[var(--primary)] text-xl" />
              <span className="text-sm font-medium text-white">
                {userDetail.smokes.label}
              </span>
            </div>
          }
          {
            userDetail.drinks && <div className="flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-4 py-2 w-max">
              <Martini className="text-[var(--primary)] text-xl" />
              <span className="text-sm font-medium text-white">
                {userDetail.drinks.label}
              </span>
            </div>
          }
          {
            userDetail.education && <div className="flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-4 py-2 w-max">
              <GraduationCap className="text-[var(--primary)] text-xl" />
              <span className="text-sm font-medium text-white">
                {userDetail.education.label}
              </span>
            </div>
          }
        </section>

        <div className="my-6">
          <h3 className="text-white text-lg font-bold leading-tight tracking-tight mb-2">Familia</h3>
        </div>

        <section className='flex flex-wrap gap-2'>
          {
            userDetail.hasChildren && userDetail.hasChildren === 0 && <div className="flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-4 py-2 w-max">
              <Baby className="text-[var(--primary)] text-xl" />
              <span className="text-sm font-medium text-white">
                No tiene hijos
              </span>
            </div>
          }
          {
            userDetail.hasChildren && userDetail.hasChildren !== 0 && <div className="flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-4 py-2 w-max">
              <Baby className="text-[var(--primary)] text-xl" />
              <span className="text-sm font-medium text-white">
                Tiene hijos
              </span>
            </div>
          }
        </section>

        <div className="my-6">
          <h3 className="text-white text-lg font-bold leading-tight tracking-tight mb-2">Identidad</h3>
        </div>

        <section className='flex flex-wrap gap-2'>
          {
            userDetail.sexualOrientation && <div className="flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-4 py-2 w-max">
              <VenusAndMars className="text-[var(--primary)] text-xl" />
              <span className="text-sm font-medium text-white">
                {userDetail.sexualOrientation.label}
              </span>
            </div>
          }
          {
            userDetail.genderIdentity && <div className="flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-4 py-2 w-max">
              <VenusAndMars className="text-[var(--primary)] text-xl" />
              <span className="text-sm font-medium text-white">
                {userDetail.genderIdentity.label}
              </span>
            </div>
          }
        </section>
      </section>
    </section>
  </main>;
}
