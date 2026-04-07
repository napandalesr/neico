import React, { useState, useEffect } from 'react';
import { UserType } from '@/types/user';
import { categorySelect, ReligionSelect } from '@/types/selet';
import { Input, Select } from '@/atoms/index';

interface StepProps {
  formData: Partial<UserType>;
  religionOptions: ReligionSelect[];
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  interests: categorySelect[] | undefined;
  errors?: Record<string, string>;
}

const Step3: React.FC<StepProps> = ({
  formData,
  religionOptions,
  onChange,
  interests,
  errors = {}
}) => {
  const [selectedInterests, setSelectedInterests] = useState<number[]>([]);

  // Inicializar con intereses seleccionados del formData
  useEffect(() => {
    if (formData.interests && Array.isArray(formData.interests)) {
      setSelectedInterests(formData.interests);
    }
  }, [formData.interests]);

  const handleInterestClick = (interestId: number, categoryId: number) => {
    // Obtener todos los intereses de la categoría actual
    const categoryInterests = interests
      ?.find(cat => cat.id === categoryId)
      ?.interestsFields.map(field => field.id) || [];

    // Filtrar seleccionados de esta categoría
    const selectedInCategory = selectedInterests.filter(id =>
      categoryInterests.includes(id)
    );

    if (selectedInterests.includes(interestId)) {
      // Deseleccionar
      const newValue = selectedInterests.filter(id => id !== interestId);
      setSelectedInterests(newValue);

      const event = {
        target: {
          name: 'interests',
          value: newValue
        }
      } as unknown as React.ChangeEvent<HTMLInputElement>;
      onChange(event);
    } else {
      if (selectedInCategory.length >= 2) return;

      const newSelected = [...selectedInterests, interestId];
      setSelectedInterests(newSelected);

      const event = {
        target: {
          name: 'interests',
          value: newSelected
        }
      } as unknown as React.ChangeEvent<HTMLInputElement>;
      onChange(event);
    }
  };

  // Contar seleccionados por categoría
  const getSelectedCount = (categoryId: number) => {
    const categoryInterests = interests
      ?.find(cat => cat.id === categoryId)
      ?.interestsFields.map(field => field.id) || [];

    return selectedInterests.filter(id =>
      categoryInterests.includes(id)
    ).length;
  };

  // Verificar si un interés está seleccionado
  const isInterestSelected = (interestId: number) => {
    return selectedInterests.includes(interestId);
  };

  // Verificar si una categoría alcanzó el límite
  const isCategoryFull = (categoryId: number) => {
    return getSelectedCount(categoryId) >= 2;
  };

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <Select
          name="religionId"
          value={formData.religion || ''}
          onChange={onChange}
          options={religionOptions.map(s => ({ value: s.id, label: s.label }))}
          placeholder="¿Cuál es tu religión?"
          error={errors.religion}
        />
      </div>
      <div className="space-y-4">
        <Input
          type='number'
          name="height"
          value={formData.height || ''}
          onChange={onChange}
          placeholder="¿Cuál es tu altura? ej 170"
          error={errors.height}
        />
      </div>
      {interests && interests.map(item => {
        const selectedCount = getSelectedCount(item.id);
        const isFull = isCategoryFull(item.id);

        return (
          <div key={item.id} className="space-y-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white text-xl font-bold font-display flex items-center gap-2">
                {item.label}
              </h3>
              <span className="text-xs font-bold px-2 py-1 bg-white/5 rounded-md text-white/50">
                {selectedCount}/2
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {item.interestsFields.map(field => {
                const isSelected = isInterestSelected(field.id);
                const isDisabled = !isSelected && isFull;

                return (
                  <button
                    key={field.id}
                    type="button"
                    onClick={() => handleInterestClick(field.id, item.id)}
                    disabled={isDisabled}
                    className={`
                      text-white/90 border-[1px] border-[var(--primary)] px-5 py-2.5 rounded-full text-sm font-semibold 
                      transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed
                      disabled:hover:scale-100 disabled:active:scale-100
                      ${isSelected
                        ? 'bg-[var(--primary)]'
                        : 'bg-[var(--primary)]/10'
                      }
                    `}
                  >
                    {field.label}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Step3;