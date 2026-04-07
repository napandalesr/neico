import React from 'react';
import { Calendar, Mail, User, Phone } from 'lucide-react';
import { UserType } from '@/types/user';
import { Input } from '@/atoms/Input';
import { TextArea } from '@/atoms/TextArea';
import { calculateAge } from '@/utils/date';

interface StepProps {
  formData: Partial<UserType>;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  errors?: Record<string, string>;
}

const Step1: React.FC<StepProps> = ({ formData, onChange, errors = {} }) => {

  // Obtener fecha máxima para el campo de fecha (18 años atrás desde hoy)
  const getMaxDate = () => {
    const today = new Date();
    const maxDate = new Date(today.getFullYear() - 18, today.getMonth(), today.getDate());
    return maxDate.toISOString().split('T')[0];
  };

  // Obtener fecha mínima (asumiendo 100 años como edad máxima razonable)
  const getMinDate = () => {
    const today = new Date();
    const minDate = new Date(today.getFullYear() - 100, today.getMonth(), today.getDate());
    return minDate.toISOString().split('T')[0];
  };

  // Formatear número de teléfono
  const formatPhoneNumber = (value: string) => {
    const numbers = value.replace(/\D/g, '');
    
    if (numbers.length <= 3) {
      return numbers;
    } else if (numbers.length <= 6) {
      return `(${numbers.slice(0, 3)}) ${numbers.slice(3)}`;
    } else if (numbers.length <= 10) {
      return `(${numbers.slice(0, 3)}) ${numbers.slice(3, 6)}-${numbers.slice(6)}`;
    } else {
      return `(${numbers.slice(0, 3)}) ${numbers.slice(3, 6)}-${numbers.slice(6, 10)}`;
    }
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formattedValue = formatPhoneNumber(e.target.value);
    const event = {
      ...e,
      target: {
        ...e.target,
        name: "phone",
        value: formattedValue
      }
    } as React.ChangeEvent<HTMLInputElement>;
    onChange(event);
  };

  return (
    <div className="space-y-6">
      <Input
        name="name"
        value={formData.name || ''}
        onChange={onChange}
        label="Nombre completo"
        placeholder="Tu nombre y apellido"
        type="text"
        required
        icon={User}
        error={errors.name}
        autoComplete="name"
        maxLength={100}
      />

      <Input
        name="email"
        value={formData.email || ''}
        onChange={onChange}
        label="Correo electrónico"
        placeholder="ejemplo@correo.com"
        type="email"
        required
        icon={Mail}
        error={errors.email}
        autoComplete="email"
        inputMode="email"
      />

      <Input
        name="phone"
        value={formData.phone || ''}
        onChange={handlePhoneChange}
        label="Teléfono"
        placeholder="(555) 123-4567"
        type="tel"
        icon={Phone}
        error={errors.phone}
        autoComplete="tel"
        inputMode="tel"
      />

      <div>
        <label className="flex flex-col w-full">
          <span className="text-white/90 text-sm font-medium leading-normal pb-2 ml-1">
            Fecha de nacimiento
            {errors.birthDate && (
              <span className="text-red-500 ml-2 text-sm font-normal">
                {errors.birthDate}
              </span>
            )}
          </span>
          <div className="relative">
            <input
              name="birthDate"
              value={formData.birthDate || ''}
              onChange={onChange}
              className={`
                form-input flex w-full rounded-xl text-white border 
                ${errors.birthDate ? 'border-red-500' : 'border-[var(--primary)]/30'} 
                bg-white/5 focus:border-[var(--primary)] focus:ring-0 
                h-14 placeholder:text-white/30 px-4 text-base font-normal
                appearance-none
              `}
              type="date"
              required
              max={getMaxDate()}
              min={getMinDate()}
              aria-invalid={!!errors.birthDate}
              aria-describedby={errors.birthDate ? 'birthDate-error' : undefined}
            />
            <Calendar className="absolute opacity-0 right-4 top-1/2 transform -translate-y-1/2 text-white/30 pointer-events-none" />
          </div>
          <div className="flex justify-between mt-2">
            <p className="text-white/50 text-xs">
              Debes tener al menos 18 años
            </p>
            {formData.birthDate && (
              <p className="text-white/50 text-xs">
                {calculateAge(formData.birthDate)} años
              </p>
            )}
          </div>
        </label>
      </div>

      <div className="space-y-4">
        <div className="px-4">
          <h4 className="text-white font-medium mb-3 flex items-center gap-2">
            <div className="w-2 h-2 bg-[var(--primary)] rounded-full"></div>
            Cuéntanos sobre ti
          </h4>
          <p className="text-white/60 text-sm mb-4">
            Esta es tu oportunidad de destacar. Cuéntanos quién eres, tus intereses, pasatiempos y lo que buscas en una relación.
          </p>
        </div>
        
        <TextArea
          name="bio"
          value={formData.bio || ''}
          onChange={onChange}
          label="Biografía"
          placeholder="Ej: Soy una persona alegre, me encanta viajar, cocinar y el cine. Busco a alguien con quien compartir aventuras y crear momentos especiales. Me apasiona la música y los deportes al aire libre..."
          rows={6}
          required
          error={errors.bio}
          characterCount={{
            current: (formData.bio || '').length,
            max: 500
          }}
        />
      </div>

      <div className="pt-4 border-t border-white/10">
        
        <div className="bg-white/5 rounded-xl p-4">
          <h4 className="text-white text-sm font-medium mb-2 flex items-center gap-2">
            <div className="w-2 h-2 bg-[var(--primary)] rounded-full"></div>
            ¿Por qué pedimos esta información?
          </h4>
          <ul className="text-white/60 text-sm space-y-1">
            <li className="flex items-start gap-2">
              <span className="text-[var(--primary)]">•</span>
              <span>Para crear una experiencia personalizada</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[var(--primary)]">•</span>
              <span>Para garantizar la seguridad de nuestra comunidad</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[var(--primary)]">•</span>
              <span>Para mostrarte perfiles compatibles</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Step1;