import React from 'react';
import { UserType } from '@/types/user';
import { Select } from '@/atoms/Select';
import { Input } from '@/atoms/Input';
import { iconsMap } from '@/utils/icons';
import { 
  EducationSelect, 
  GenderIdentitySelect, 
  GenderSelect, 
  HabitsSelect, 
  HasChildrenSelect, 
  PetsSelect, 
  RelationshipModelSelect, 
  RelationshipTypeSelect, 
  SexualOrientationSelect, 
  WantsChildrenSelect 
} from '@/types/selet';

interface StepProps {
  formData: Partial<UserType>;
  educationOptions: EducationSelect[];
  relationshipTypeOptions: RelationshipTypeSelect[];
  relationshipModelOptions: RelationshipModelSelect[];
  genderOptions: GenderSelect[];
  genderIdentityOptions: GenderIdentitySelect[];
  sexualOrientationOptions: SexualOrientationSelect[];
  habitsOptions: HabitsSelect[];
  wantsChildrenOptions: WantsChildrenSelect[];
  petsOptions: PetsSelect[];
  hasChildrenOptions: HasChildrenSelect[];
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  onSkip: () => void;
  errors?: Record<string, string>;
}

const Step2: React.FC<StepProps> = ({
  formData,
  relationshipTypeOptions,
  relationshipModelOptions,
  genderOptions,
  genderIdentityOptions,
  sexualOrientationOptions,
  habitsOptions,
  educationOptions,
  wantsChildrenOptions,
  petsOptions,
  hasChildrenOptions,
  onChange, onSkip, errors = {} }) => {

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <h3 className="text-white/60 text-xs font-bold leading-tight tracking-[0.05em] uppercase">¿QUÉ ESTÁS BUSCANDO?</h3>
        <div className="flex gap-3 py-4 flex-wrap">
          {
            relationshipTypeOptions.map(item =>
              <button
                type='button'
                onClick={
                  () => onChange({
                    target: {
                      name: "relationshipTypeId",
                      value: item.id,
                    },
                  } as unknown as React.ChangeEvent<HTMLInputElement>)
                }
                className={`flex h-11 shrink-0 items-center justify-center gap-x-2 rounded-full  border border-white/10 hover:bg-white/10
                 pl-4 pr-5 transition-all cursor-pointer ${item.id === formData.relationshipTypeId ? 'bg-[var(--primary)]' : 'bg-white/5'}`}>
                <span className="material-symbols-outlined text-white text-[20px]">
                  {iconsMap[item.icon]}
                </span>
                <p className="text-white text-sm font-medium leading-normal">{item.label}</p>
              </button>)
          }
        </div>
      </div>
      <div className="space-y-4">
        <h3 className="text-white/60 text-xs font-bold leading-tight tracking-[0.05em] uppercase">MODELO DE RELACIÓN</h3>

        <div className="flex flex-col gap-3 radio-checked-svg">
          {
            relationshipModelOptions.map(item =>
              <label className="flex items-center gap-4 rounded-3xl border border-solid border-white/10 bg-white/5 p-4 flex-row-reverse active:scale-[0.98] transition-all cursor-pointer">
                <input
                  className="h-6 w-6 border-2 border-white/20 bg-transparent text-transparent checked:border-[var(--primary)] checked:bg-[var(--primary)] focus:outline-none focus:ring-0 focus:ring-offset-0 checked:focus:border-[var(--primary)] cursor-pointer"
                  name="relationshipModelId"
                  onClick={
                    () => onChange({
                      target: {
                        name: "relationshipModelId",
                        value: item.id,
                      },
                    } as unknown as React.ChangeEvent<HTMLInputElement>)
                  }
                  type="radio" />
                <div className="flex grow flex-col">
                  <div className="flex items-center gap-2">
                    <p className="text-white text-base font-semibold leading-normal">{item.label}</p>
                  </div>
                  <p className="text-white/50 text-sm font-normal leading-normal">{item.description}</p>
                </div>
              </label>)
          }
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-white/60 text-xs font-bold leading-tight tracking-[0.05em] uppercase">¿COMO DE IDENTIFICAS?</h3>

        <Select
          name="genderId"
          value={formData.genderId || ''}
          onChange={onChange}
          options={genderOptions.map(g => ({ value: g.id, label: g.label }))}
          placeholder="Género biológico"
          error={errors.gender}
        />

        <Select
          name="genderIdentityId"
          value={formData.genderIdentityId || ''}
          onChange={onChange}
          options={genderIdentityOptions.map(g => ({ value: g.id, label: g.label }))}
          placeholder="Identidad"
          error={errors.genderIdentity}
        />

        <Select
          name="sexualOrientationId"
          value={formData.sexualOrientationId || ''}
          onChange={onChange}
          options={sexualOrientationOptions.map(s => ({ value: s.id, label: s.label }))}
          placeholder="¿Cuál es tu orientación sexual?"
          error={errors.sexualOrientation}
        />
      </div>

      <div className="space-y-4">
        <h3 className="text-white/60 text-xs font-bold leading-tight tracking-[0.05em] uppercase">PROFESIÓN Y ESTUDIOS</h3>

        <Input
          name="occupation"
          value={formData.occupation || ''}
          onChange={onChange}
          placeholder="Ocupación - Ej: Ingeniero, Estudiante, Chef"
          type="text"
          error={errors.occupation}
        />

        <Select
          name="educationId"
          value={formData.educationId || ''}
          onChange={onChange}
          options={educationOptions.map(s => ({ value: s.id, label: s.label }))}
          placeholder="Selecciona tu nivel de estudios"
          error={errors.education}
        />
      </div>

      <div className="space-y-4">
        <h3 className="text-white/60 text-xs font-bold leading-tight tracking-[0.05em] uppercase">FAMILIA</h3>

        <Select
          name="wantsChildrenId"
          value={formData.wantsChildrenId || ''}
          onChange={onChange}
          options={wantsChildrenOptions.map(s => ({ value: s.id, label: s.label }))}
          placeholder="¿Quieres tener hijos?"
          error={errors.wantsChildrenId}
        />

        <Select
          name="hasChildrenId"
          value={formData.hasChildrenId?.toString() || ''}
          onChange={onChange}
          options={hasChildrenOptions.map(s => ({ value: s.id, label: s.label }))}
          placeholder="¿Tienes hijos? - Ej: 0, 1, 2"
          error={errors.hasChildrenId}
        />

        <Select
          name="petsId"
          value={formData.petsId?.toString() || ''}
          onChange={onChange}
          options={petsOptions.map(s => ({ value: s.id, label: s.label }))}
          placeholder="¿Tienes o te gustan las mascotas?"
          error={errors.petsId}
        />
      </div>

      <div className="space-y-4">
        <h3 className="text-white/60 text-xs font-bold leading-tight tracking-[0.05em] uppercase">HÁBITOS DE VIDA</h3>

        <Select
          name="smokesId"
          value={formData.smokesId?.toString() || ''}
          onChange={onChange}
          options={habitsOptions.map(h => ({ value: h.id, label: h.label }))}
          placeholder="¿Con qué frecuencia fumas?"
          error={errors.smokesId}
        />

        <Select
          name="drinksId"
          value={formData.drinksId?.toString() || ''}
          onChange={onChange}
          options={habitsOptions.map(h => ({ value: h.id, label: h.label }))}
          placeholder="¿Con qué frecuencia bebes alcohol?"
          error={errors.drinksId}
        />
      </div>

      {/* Nota informativa */}
      <div className="px-4 pt-4 border-t border-white/10">
        <div className="bg-white/5 rounded-xl p-4">
          <h4 className="text-white text-sm font-medium mb-2 flex items-center gap-2">
            <div className="w-2 h-2 bg-[var(--primary)] rounded-full"></div>
            Tu privacidad es importante
          </h4>
          <p className="text-white/60 text-sm">
            Toda la información que proporciones es confidencial y solo será visible para otros usuarios que coincidan con tus preferencias. Puedes actualizar o eliminar cualquier información en cualquier momento desde la configuración de tu perfil.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Step2;