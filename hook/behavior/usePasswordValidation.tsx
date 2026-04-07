import { useState, useEffect, JSX } from 'react';

export interface PasswordValidationResult {
  hasMinLength: boolean;
  hasUppercase: boolean;
  hasLowercase: boolean;
  hasNumber: boolean;
  hasSpecialChar: boolean;
  strength: 'débil' | 'media' | 'fuerte';
  score: number;
  isValid: boolean;
}

interface UsePasswordValidationOptions {
  minLength?: number;
  requireUppercase?: boolean;
  requireLowercase?: boolean;
  requireNumber?: boolean;
  requireSpecialChar?: boolean;
  minStrength?: 'débil' | 'media' | 'fuerte';
}

const DEFAULT_OPTIONS: UsePasswordValidationOptions = {
  minLength: 8,
  requireUppercase: true,
  requireLowercase: true,
  requireNumber: true,
  requireSpecialChar: true,
  minStrength: 'media',
};

export function usePasswordValidation(
  password: string,
  options: UsePasswordValidationOptions = {}
) {
  const [validation, setValidation] = useState<PasswordValidationResult>({
    hasMinLength: false,
    hasUppercase: false,
    hasLowercase: false,
    hasNumber: false,
    hasSpecialChar: false,
    strength: 'débil',
    score: 0,
    isValid: false,
  });

  const config = { ...DEFAULT_OPTIONS, ...options };

  // Función principal de validación
  const validatePassword = (pass: string): PasswordValidationResult => {
    // Validaciones básicas
    const hasMinLength = pass.length >= config.minLength!;
    const hasUppercase = /[A-Z]/.test(pass);
    const hasLowercase = /[a-z]/.test(pass);
    const hasNumber = /[0-9]/.test(pass);
    const hasSpecialChar = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(pass);

    // Calcular puntuación (0-4)
    let score = 0;
    if (hasMinLength) score++;
    if (hasUppercase) score++;
    if (hasNumber) score++;
    if (hasSpecialChar) score++;

    // Determinar fortaleza
    let strength: 'débil' | 'media' | 'fuerte' = 'débil';
    if (score === 4) {
      strength = 'fuerte';
    } else if (score >= 2) {
      strength = 'media';
    }

    // Verificar requisitos mínimos
    const meetsRequirements = 
      (!config.requireUppercase || hasUppercase) &&
      (!config.requireLowercase || hasLowercase) &&
      (!config.requireNumber || hasNumber) &&
      (!config.requireSpecialChar || hasSpecialChar) &&
      hasMinLength;

    // Verificar fortaleza mínima
    const strengthOrder = { 'débil': 0, 'media': 1, 'fuerte': 2 };
    const meetsMinStrength = strengthOrder[strength] >= strengthOrder[config.minStrength!];

    // Validación final
    const isValid = meetsRequirements && meetsMinStrength;

    return {
      hasMinLength,
      hasUppercase,
      hasLowercase,
      hasNumber,
      hasSpecialChar,
      strength,
      score,
      isValid,
    };
  };

  // Actualizar validación cuando cambia la contraseña
  useEffect(() => {
    const result = validatePassword(password);
    setValidation(result);
  }, [password]);

  // Helper para obtener color según fortaleza
  const getStrengthColor = (): string => {
    switch(validation.strength) {
      case 'débil': return 'text-red-500';
      case 'media': return 'text-yellow-500';
      case 'fuerte': return 'text-green-500';
      default: return 'text-white/70';
    }
  };

  // Helper para generar barras de fortaleza
  const getStrengthBars = (): JSX.Element[] => {
    const bars: JSX.Element[] = [];
    const score = validation.score;
    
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

  // Helper para obtener descripción de fortaleza
  const getStrengthDescription = (): string => {
    switch(validation.strength) {
      case 'débil': return 'Contraseña débil. Agrega mayúsculas, números y símbolos.';
      case 'media': return 'Contraseña aceptable. Puede ser más segura.';
      case 'fuerte': return '¡Excelente! Tu contraseña es muy segura.';
      default: return '';
    }
  };

  // Helper para obtener lista de requisitos faltantes
  const getMissingRequirements = (): string[] => {
    const missing: string[] = [];
    
    if (!validation.hasMinLength) {
      missing.push(`Mínimo ${config.minLength} caracteres`);
    }
    if (config.requireUppercase && !validation.hasUppercase) {
      missing.push('Al menos una letra mayúscula');
    }
    if (config.requireLowercase && !validation.hasLowercase) {
      missing.push('Al menos una letra minúscula');
    }
    if (config.requireNumber && !validation.hasNumber) {
      missing.push('Al menos un número');
    }
    if (config.requireSpecialChar && !validation.hasSpecialChar) {
      missing.push('Al menos un carácter especial (!@#$%^&*)');
    }
    
    return missing;
  };

  // Helper para verificar si cumple con un requisito específico
  const checkRequirement = (requirement: keyof PasswordValidationResult): boolean => {
    const value = validation[requirement];
    return typeof value === 'boolean' ? value : false;
  };

  return {
    // Resultado de validación
    validation,
    
    // Helpers para UI
    getStrengthColor,
    getStrengthBars,
    getStrengthDescription,
    getMissingRequirements,
    checkRequirement,
    
    // Función de validación (por si se necesita externamente)
    validatePassword: (pass: string) => validatePassword(pass),
  };
}

// Tipo simplificado para usar en componentes
export type PasswordValidation = ReturnType<typeof usePasswordValidation>;