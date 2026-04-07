import { Upload, X, Eye, EyeOff } from 'lucide-react';
import React, { useRef, useState } from 'react';
import { UserType } from '@/types/user';
import { Input } from '@/atoms/Input';
import { Checkbox } from '@/atoms/Checkbox';
import { PasswordValidation } from '@/hook/behavior/usePasswordValidation';

interface StepProps {
  formData: Partial<UserType>;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  onPasswordChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  password: string;
  passwordValidation: PasswordValidation;
  errors?: Record<string, string>;
}

const Step4: React.FC<StepProps> = ({ 
  formData, 
  onChange, 
  onPasswordChange,
  password,
  passwordValidation,
  errors = {}
}) => {
  const profileInputRef = useRef<HTMLInputElement>(null);
  const additionalInputRef = useRef<HTMLInputElement>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [additionalPhotos, setAdditionalPhotos] = useState<File[]>([]);
  const [profilePhoto, setProfilePhoto] = useState<File | null>(null);

  // Crear URLs temporales para previews
  const [profilePreview, setProfilePreview] = useState<string>('');
  const [additionalPreviews, setAdditionalPreviews] = useState<string[]>([]);

  // Manejar foto de perfil
  const handleProfilePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validar tipo de archivo
      if (!file.type.startsWith('image/')) {
        alert('Por favor selecciona una imagen válida');
        return;
      }
      
      // Validar tamaño (máx 10MB)
      if (file.size > 10 * 1024 * 1024) {
        alert('La imagen es demasiado grande. Máximo 10MB');
        return;
      }
      
      setProfilePhoto(file);
      
      // Crear preview
      const url = URL.createObjectURL(file);
      setProfilePreview(url);
      
      // Actualizar formData (simulado)
      const event = {
        target: {
          name: 'profilePhoto',
          value: file
        }
      } as unknown as React.ChangeEvent<HTMLInputElement>;
      onChange(event);
    }
  };

  // Manejar fotos adicionales
  const handleAdditionalPhotosChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    
    if (files.length === 0) return;
    
    // Validar cantidad máxima
    const totalPhotos = additionalPhotos.length + files.length;
    if (totalPhotos > 5) {
      alert('Máximo 5 fotos adicionales permitidas');
      return;
    }
    
    // Validar cada archivo
    const validFiles: File[] = [];
    const invalidFiles: string[] = [];
    
    files.forEach(file => {
      if (!file.type.startsWith('image/')) {
        invalidFiles.push(file.name);
      } else if (file.size > 10 * 1024 * 1024) {
        invalidFiles.push(`${file.name} (muy grande)`);
      } else {
        validFiles.push(file);
      }
    });
    
    if (invalidFiles.length > 0) {
      alert(`Algunas imágenes no son válidas:\n${invalidFiles.join('\n')}`);
    }
    
    if (validFiles.length > 0) {
      const newPhotos = [...additionalPhotos, ...validFiles].slice(0, 5);
      setAdditionalPhotos(newPhotos);
      
      // Crear previews
      const newPreviews = validFiles.map(file => URL.createObjectURL(file));
      setAdditionalPreviews(prev => [...prev, ...newPreviews].slice(0, 5));
      
      // Actualizar formData (simulado)
      const event = {
        target: {
          name: 'photos',
          value: newPhotos
        }
      } as unknown as React.ChangeEvent<HTMLInputElement>;
      onChange(event);
    }
  };

  // Eliminar foto de perfil
  const removeProfilePhoto = () => {
    if (profilePreview) {
      URL.revokeObjectURL(profilePreview);
    }
    setProfilePhoto(null);
    setProfilePreview('');
    
    if (profileInputRef.current) {
      profileInputRef.current.value = '';
    }
    
    // Actualizar formData
    const event = {
      target: {
        name: 'profilePhoto',
        value: null
      }
    } as unknown as React.ChangeEvent<HTMLInputElement>;
    onChange(event);
  };

  // Eliminar foto adicional
  const removeAdditionalPhoto = (index: number) => {
    // Revocar URL
    if (additionalPreviews[index]) {
      URL.revokeObjectURL(additionalPreviews[index]);
    }
    
    const newPhotos = [...additionalPhotos];
    newPhotos.splice(index, 1);
    setAdditionalPhotos(newPhotos);
    
    const newPreviews = [...additionalPreviews];
    newPreviews.splice(index, 1);
    setAdditionalPreviews(newPreviews);
    
    // Actualizar formData
    const event = {
      target: {
        name: 'photos',
        value: newPhotos
      }
    } as unknown as React.ChangeEvent<HTMLInputElement>;
    onChange(event);
  };

  // Limpiar URLs al desmontar
  React.useEffect(() => {
    return () => {
      if (profilePreview) {
        URL.revokeObjectURL(profilePreview);
      }
      additionalPreviews.forEach(url => URL.revokeObjectURL(url));
    };
  }, []);

  // Obtener color según fortaleza de contraseña
  const getStrengthColor = () => {
    switch(passwordValidation.validation.strength) {
      case 'débil': return 'text-red-500';
      case 'media': return 'text-yellow-500';
      case 'fuerte': return 'text-green-500';
      default: return 'text-white/70';
    }
  };

  // Generar barras de fortaleza
  const getStrengthBars = () => {
    const bars = [];
    const score = passwordValidation.validation.score;
    
    for (let i = 0; i < 4; i++) {
      let bgColor = 'bg-white/10';
      if (i < score) {
        if (score <= 1) bgColor = 'bg-red-500';
        else if (score <= 2) bgColor = 'bg-yellow-500';
        else bgColor = 'bg-green-500';
      }
      bars.push(
        <div 
          key={i} 
          className={`h-1 flex-1 rounded-full transition-all duration-300 ${bgColor}`}
        />
      );
    }
    return bars;
  };

  // Manejar cambios de contraseña
  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (onPasswordChange) {
      onPasswordChange(e);
    } else {
      onChange(e);
    }
  };

  return (
    <div className="space-y-8">
      {/* Sección 1: Foto de perfil (obligatoria) */}
      <div className="space-y-4">
        <div className="px-4">
          <h3 className="text-white text-lg font-semibold mb-2">Tu foto de perfil</h3>
          <p className="text-white/60 text-sm">
            Sube una foto clara de tu rostro. Esta será la primera impresión que otros tendrán de ti.
          </p>
          <p className="text-red-500 text-sm mt-1">* Obligatorio</p>
        </div>

        <div className="px-4">
          <input
            ref={profileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleProfilePhotoChange}
            className="hidden"
          />
          
          {profilePreview ? (
            <div className="flex flex-col items-center">
              <div className="relative w-40 h-40">
                <img
                  src={profilePreview}
                  alt="Foto de perfil"
                  className="w-full h-full object-cover rounded-full border-4 border-[var(--primary)]"
                />
                <button
                  type="button"
                  onClick={removeProfilePhoto}
                  className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-2 hover:bg-red-600 transition-colors shadow-lg"
                  aria-label="Eliminar foto"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-white/70 text-sm mt-3">
                Foto seleccionada. Puedes cambiarla haciendo clic de nuevo.
              </p>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => profileInputRef.current?.click()}
              className="w-full h-64 rounded-2xl border-3 border-dashed border-[var(--primary)]/40 bg-white/5 flex flex-col items-center justify-center hover:bg-white/10 transition-all group"
            >
              <div className="w-20 h-20 bg-[var(--primary)]/20 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Upload className="w-10 h-10 text-[var(--primary)]" />
              </div>
              <p className="text-white text-lg font-medium mb-2">Subir foto de perfil</p>
              <p className="text-white/50 text-sm text-center max-w-xs">
                Recomendado: JPG o PNG. Mínimo 400x400px, máximo 10MB
              </p>
            </button>
          )}
          
          {errors.profilePhoto && (
            <p className="text-red-500 text-sm mt-3 text-center">
              {errors.profilePhoto}
            </p>
          )}
        </div>
      </div>

      {/* Sección 2: Fotos adicionales (opcionales) */}
      <div className="space-y-4">
        <div className="px-4">
          <h3 className="text-white text-lg font-semibold mb-2">Fotos adicionales</h3>
          <p className="text-white/60 text-sm">
            Agrega hasta 5 fotos más para mostrar diferentes aspectos de tu personalidad y vida.
          </p>
          <p className="text-white/40 text-xs mt-1">Opcional - pero recomendado</p>
        </div>

        <div className="px-4">
          <input
            ref={additionalInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleAdditionalPhotosChange}
            className="hidden"
            multiple
          />
          
          <div className="grid grid-cols-3 gap-3">
            {additionalPreviews.map((url, index) => (
              <div key={index} className="relative aspect-square group">
                <img
                  src={url}
                  alt={`Foto adicional ${index + 1}`}
                  className="w-full h-full object-cover rounded-xl border-2 border-[var(--primary)]/30 group-hover:border-[var(--primary)] transition-colors"
                />
                <button
                  type="button"
                  onClick={() => removeAdditionalPhoto(index)}
                  className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors shadow-lg opacity-0 group-hover:opacity-100"
                  aria-label={`Eliminar foto ${index + 1}`}
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
            
            {additionalPhotos.length < 5 && (
              <button
                type="button"
                onClick={() => additionalInputRef.current?.click()}
                className="aspect-square rounded-xl border-2 border-dashed border-[var(--primary)]/30 bg-white/5 flex flex-col items-center justify-center hover:bg-white/10 transition-all group"
              >
                <Upload className="w-8 h-8 text-[var(--primary)] mb-2" />
                <span className="text-white/70 text-xs">Agregar foto</span>
              </button>
            )}
          </div>
          
          <p className="text-white/50 text-sm text-center mt-3">
            {additionalPhotos.length}/5 fotos seleccionadas
          </p>
        </div>
      </div>

      {/* Sección 3: Contraseña (obligatoria) */}
      <div className="space-y-4">
        <div className="px-4">
          <h3 className="text-white text-lg font-semibold mb-2">Seguridad de tu cuenta</h3>
          <p className="text-white/60 text-sm">
            Crea una contraseña segura para proteger tu cuenta.
          </p>
        </div>

        <div className="space-y-6">
          <div className="px-4">
            <Input
              name="password"
              value={password}
              onChange={handlePasswordChange}
              label="Contraseña"
              placeholder="Mínimo 8 caracteres"
              type={showPassword ? "text" : "password"}
              required
              icon={showPassword ? EyeOff : Eye}
              onIconClick={() => setShowPassword(!showPassword)}
              error={errors.password}
            />
          </div>

          {/* Indicador de fortaleza */}
          <div className="px-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-white/70 text-sm">Fortaleza de la contraseña</span>
              <span className={`${getStrengthColor()} text-sm font-medium capitalize`}>
                {passwordValidation.validation.strength}
              </span>
            </div>
            
            <div className="flex gap-1">
              {getStrengthBars()}
            </div>
            
            {/* Requisitos */}
            <div className="space-y-2 pt-2">
              <p className="text-white/70 text-sm">La contraseña debe tener:</p>
              <ul className="space-y-1">
                <li className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${
                    passwordValidation.validation.hasMinLength ? 'bg-green-500' : 'bg-white/30'
                  }`} />
                  <span className={`text-sm ${
                    passwordValidation.validation.hasMinLength ? 'text-green-400' : 'text-white/50'
                  }`}>
                    Al menos 8 caracteres
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${
                    passwordValidation.validation.hasUppercase ? 'bg-green-500' : 'bg-white/30'
                  }`} />
                  <span className={`text-sm ${
                    passwordValidation.validation.hasUppercase ? 'text-green-400' : 'text-white/50'
                  }`}>
                    Al menos una letra mayúscula
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${
                    passwordValidation.validation.hasNumber ? 'bg-green-500' : 'bg-white/30'
                  }`} />
                  <span className={`text-sm ${
                    passwordValidation.validation.hasNumber ? 'text-green-400' : 'text-white/50'
                  }`}>
                    Al menos un número
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${
                    passwordValidation.validation.hasSpecialChar ? 'bg-green-500' : 'bg-white/30'
                  }`} />
                  <span className={`text-sm ${
                    passwordValidation.validation.hasSpecialChar ? 'text-green-400' : 'text-white/50'
                  }`}>
                    Al menos un carácter especial (!@#$%^&*)
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Sección 4: Términos y condiciones */}
      <div className="space-y-4 px-4">
        <Checkbox
          name="terms"
          checked={formData.terms}
          onChange={onChange}
          required
          error={errors.terms}
          label={
            <div className="text-white/70 text-sm leading-relaxed">
              Acepto los{' '}
              <button 
                type="button"
                className="text-[var(--primary)] font-semibold hover:underline"
                onClick={() => window.open('/terminos', '_blank')}
              >
                Términos y Condiciones
              </button>{' '}
              y la{' '}
              <button 
                type="button"
                className="text-[var(--primary)] font-semibold hover:underline"
                onClick={() => window.open('/privacidad', '_blank')}
              >
                Política de Privacidad
              </button>{' '}
              de la aplicación. Confirmo que soy mayor de 18 años y que la información proporcionada es verídica.
            </div>
          }
        />
      </div>
    </div>
  );
};

export default Step4;