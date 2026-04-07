import { useState, useCallback, useEffect } from 'react';

import { useAppDispatch, useAppSelector } from '../store/useAppDispatch';
import { UserType } from '@/types/user';
import { usePasswordValidation } from './usePasswordValidation';
import { useFormValidation } from './useFormValidation';
import { useStepNavigation } from './useStepNavigation';
import {
  setFormData as setFormDataAction,
  setPassword as setPasswordAction,
  setCurrentStep
} from '@/store/slices/registerSlice';
import { useSession } from 'next-auth/react';
import { createUser } from '@/services/users';

export const useRegisterForm = () => {
  const { data: session } = useSession();

  const dispatch = useAppDispatch();
  const { formData, currentStep } = useAppSelector(state => state.register);

  const [localPassword, setLocalPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const passwordValidation = usePasswordValidation(localPassword);
  const { validateStep, ...formValidation } = useFormValidation(localPassword, passwordValidation.validation);
  const stepNavigation = useStepNavigation();

  useEffect(() => {
    if (session) {
      if (!formData.name || !formData.email) {
        dispatch(setFormDataAction({
          ...formData,
          name: session?.user?.name ?? '',
          email: session?.user?.email ?? ''
        }));
      }
    }
  }, [session]);

  useEffect(() => {
    validateStep(formData, currentStep);
  }, [formData])

  const submitForm = async (): Promise<{ success: boolean; error?: string }> => {
    setIsSubmitting(true);
    setSubmitError(null);
    const response = await createUser(formData, localPassword, session?.accessToken ?? '');
    setSubmitSuccess(response.success);
    if(!response.success) {
      setSubmitError("Hubo un error");
    }
    return response
  };

  // Actualizar datos del formulario
  const updateFormData = (data: Partial<UserType>) => {
    dispatch(setFormDataAction(data));
  };

  // Actualizar contraseña
  const updatePassword = (password: string) => {
    setLocalPassword(password);
    dispatch(setPasswordAction(password));
  };

  // Manejar cambios de campos
  const handleFieldChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;

    const target = e.target as HTMLInputElement;

    if (name === 'password') {
      updatePassword(value);
    } else if (type === 'checkbox') {
      updateFormData({ [name]: target.checked });
    } else {
      updateFormData({ [name]: value });
    }
  };

  // Manejar siguiente paso
  const handleNext = useCallback(async (): Promise<boolean> => {
    if (!formValidation.isValid) {
      //console.log('Errores de validación:', formValidation.errors);
      return false;
    }

    try {
      await stepNavigation.nextStep();
      if(currentStep === 4) {
        await submitForm();
      }

      return true;
    } catch (error) {
      //console.error('Error al avanzar:', error);
      return false;
    }
  }, [formValidation.isValid, formValidation.errors, stepNavigation]);

  // Manejar paso anterior
  const handlePrev = async (): Promise<void> => {
    await stepNavigation.prevStep();
  };

  // Omitir paso 2 y 3
  const skipStep = async (): Promise<void> => {
    if (currentStep === 2 || currentStep === 3) {
      await stepNavigation.nextStep();
    }
  };

  // Ir a un paso específico
  const goToStep = (step: number) => {
    dispatch(setCurrentStep(step));
  };

  // Determinar si el botón siguiente debe estar deshabilitado
  const isNextDisabled = !formValidation.isValid || stepNavigation.isTransitioning;

  // Determinar si el botón anterior debe estar deshabilitado
  const isPrevDisabled = currentStep === 1 || stepNavigation.isTransitioning;

  // Obtener título del paso actual
  const getStepTitle = (): string => {
    const titles: Record<number, string> = {
      1: "Información básica",
      2: "Sobre ti",
      3: "Tus intereses",
      4: "Foto y seguridad",
      5: "¡Listo!",
    };
    return titles[currentStep] || "Registro";
  };

  // Obtener subtítulo del paso actual
  const getStepSubtitle = (): string => {
    const subtitles: Record<number, string> = {
      1: "Comencemos con lo básico.",
      2: "Ayúdanos a mostrarte perfiles que realmente te interesen.",
      3: "Selecciona máximo 2 por categoria.",
      4: "Sube tu foto y crea una contraseña segura.",
      5: "Ya puedes comenzar a usar la aplicación.",
    };
    return subtitles[currentStep] || "";
  };

  // Obtener porcentaje de progreso
  const getProgressPercentage = (): number => {
    return (currentStep / stepNavigation.totalSteps) * 100;
  };

  return {
    // Estado
    formData,
    password: localPassword,
    currentStep,
    isSubmitting,
    submitError,
    submitSuccess,
    totalSteps: stepNavigation.totalSteps,

    // Validaciones
    passwordValidation,
    formValidation,

    // Navegación
    stepNavigation,

    // Acciones
    updateFormData,
    updatePassword,
    handleFieldChange,
    handleNext,
    handlePrev,
    skipStep,
    goToStep,
    submitForm,

    // Utilidades
    isNextDisabled,
    isPrevDisabled,
    getStepTitle,
    getStepSubtitle,
    getProgressPercentage,
  };
};