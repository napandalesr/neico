import { useCallback, useRef } from 'react';
import { useAppDispatch, useAppSelector } from '../store/useAppDispatch';
import { goToNextStep, goToPrevStep } from '@/store/slices/registerSlice';

interface UseStepNavigationReturn {
  // Navegación básica
  nextStep: () => Promise<void>;
  prevStep: () => Promise<void>;
  
  // Navegación directa
  goToStep: (step: number) => void;
  
  // Estado
  currentStep: number;
  totalSteps: number;
  canGoNext: boolean;
  canGoPrev: boolean;
  
  // Animación
  isTransitioning: boolean;
}

export const useStepNavigation = (): UseStepNavigationReturn => {
  const dispatch = useAppDispatch();
  const { currentStep } = useAppSelector((state) => state.register);
  
  const isTransitioningRef = useRef(false);
  const containerRef = useRef<HTMLElement | null>(null);
  const totalSteps = 5;

  // Inicializar referencia
  const initContainer = useCallback(() => {
    if (typeof document !== 'undefined') {
      containerRef.current = document.querySelector('.form-container');
    }
  }, []);

  // Animación de transición
  const animateTransition = useCallback(async (direction: 'next' | 'prev'): Promise<void> => {
    if (isTransitioningRef.current) return;
    
    isTransitioningRef.current = true;
    
    return new Promise((resolve) => {
      // Asegurar referencia
      if (!containerRef.current) initContainer();
      
      const container = containerRef.current;
          console.log("direction", direction);
      
      if (container) {
        const translateX = direction === 'next' ? '-100%' : '100%';
        
        // Salida
        container.style.transform = `translateX(${translateX})`;
        container.style.opacity = '0';
        
        setTimeout(() => {
          // Cambiar paso
          
          if (direction === 'next') {
            dispatch(goToNextStep());
          } else {
            dispatch(goToPrevStep());
          }
          
          // Entrada
          setTimeout(() => {
            container.style.transform = 'translateX(0)';
            container.style.opacity = '1';
            
            isTransitioningRef.current = false;
            resolve();
          }, 50);
        }, 250);
      } else {
        // Sin animación
        if (direction === 'next') {
          dispatch(goToNextStep());
        } else {
          dispatch(goToPrevStep());
        }
        
        isTransitioningRef.current = false;
        resolve();
      }
    });
  }, [dispatch, initContainer]);

  // Navegar al siguiente paso
  const nextStep = useCallback(async (): Promise<void> => {
    if (currentStep >= totalSteps) return;
    await animateTransition('next');
  }, [currentStep, totalSteps, animateTransition]);

  // Navegar al paso anterior
  const prevStep = useCallback(async (): Promise<void> => {
    if (currentStep <= 1) return;
    await animateTransition('prev');
  }, [currentStep, animateTransition]);

  // Ir a un paso específico (sin animación)
  const goToStep = useCallback((step: number) => {
    if (step >= 1 && step <= totalSteps) {
      dispatch({ type: 'register/setCurrentStep', payload: step });
    }
  }, [dispatch, totalSteps]);

  // Inicializar al montar
  if (typeof document !== 'undefined' && !containerRef.current) {
    initContainer();
  }

  return {
    // Navegación
    nextStep,
    prevStep,
    goToStep,
    
    // Estado
    currentStep,
    totalSteps,
    canGoNext: currentStep < totalSteps,
    canGoPrev: currentStep > 1,
    
    // Animación
    isTransitioning: isTransitioningRef.current,
  };
};