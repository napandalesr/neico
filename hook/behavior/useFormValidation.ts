import { useState, useCallback, useEffect } from 'react';
import { UserType } from '@/types/user';
import { PasswordValidationResult } from './usePasswordValidation';

interface FormValidationState {
  errors: Record<string, string>;
  isValid: boolean;
}

export function useFormValidation(
  password: string = '',
  passwordValidation?: PasswordValidationResult,
  
) {
  const [state, setState] = useState<FormValidationState>({
    errors: {},
    isValid: false
  });

  // Validaciones simples por campo
  const validateField = (field: string, value: any): string | null => {
    const errors: Record<string, string> = {};
    
    switch (field) {
      case 'name':
        if (!value?.trim()) return 'es obligatorio';
        if (value.trim().length < 2) return 'Mínimo 2 caracteres';
        return null;

      case 'email':
        if (!value?.trim()) return 'es obligatorio';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Correo inválido';
        return null;

      case 'birthDate':
        if (!value) return 'obligatoria';
        const birthDate = new Date(value);
        const today = new Date();
        const minAgeDate = new Date(today.getFullYear() - 18, today.getMonth(), today.getDate());
        if (birthDate > minAgeDate) return 'Debes tener al menos 18 años';
        return null;

      case 'bio':
        if (!value?.trim()) return 'obligatoria';
        if (value.trim().length < 10) return 'Mínimo 10 caracteres';
        if (value.trim().length > 500) return 'Máximo 500 caracteres';
        return null;

      case 'profilePhoto':
        if (!value) return 'La foto de perfil es obligatoria';
        return null;

      case 'password':
        if (!password) return 'obligatoria';
        if (passwordValidation && passwordValidation.strength === "débil") {
          return 'Contraseña no cumple requisitos';
        }
        return null;

      case 'terms':
        if (!value) return 'Debes aceptar los términos';
        return null;

      default:
        return null;
    }
  };

  // Validar todo según el paso actual
  const validateStep = (formData: Partial<UserType>, currentStep?: number) => {
    const errors: Record<string, string> = {};
    
    switch (currentStep) {
      case 1:
        ['name', 'email', 'birthDate', 'bio'].forEach(field => {
          const error = validateField(field, formData[field as keyof UserType]);
          if (error) errors[field] = error;
        });
        break;

      case 4:
        const photoError = validateField('profilePhoto', formData.profilePhoto);
        if (photoError) errors.profilePhoto = photoError;

        const passwordError = validateField('password', password);
        if (passwordError) errors.password = passwordError;

        const termsError = validateField('terms', formData.terms);
        if (termsError) errors.terms = termsError;
        break;

      default:
        break;
    }
    console.log("errors", errors);
    

    const isValid = Object.keys(errors).length === 0;
    
    setState({ errors, isValid });
    
    return { errors, isValid };
  };

  return {
    ...state,
    validateStep
  };
}