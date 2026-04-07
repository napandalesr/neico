"use client";

import { ArrowRight, ChevronLeft, Check } from 'lucide-react';
import React from 'react';
import Step1 from './Step1';
import Step2 from './Step2';
import Step3 from './Step3';
import Step4 from './Step4';
import { useRegisterForm } from '@/hook/behavior/useRegisterForm';
import Step5 from './Step5';
import { useSelects } from '@/hook/queries/useSelects';

const RegisterPage = () => {
  const {
    // Estado
    formData,
    password,
    currentStep,
    isSubmitting,
    submitError,
    submitSuccess,
    totalSteps,

    // Validaciones
    formValidation,
    passwordValidation,

    // Acciones
    handleFieldChange,
    handleNext,
    handlePrev,
    skipStep,
    submitForm,

    // Utilidades
    isNextDisabled,
    isPrevDisabled,
    getStepTitle,
    getStepSubtitle,
    getProgressPercentage,
  } = useRegisterForm();

  const { 
    interests, 
    relationshipType, 
    relationshipModel, 
    genderEntity, 
    gender, 
    habits, 
    sexualOrientation, 
    education, 
    religion, 
    pets, 
    wantsChildren,
    hasChildren
  } = useSelects()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await handleNext();
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <Step1
            formData={formData}
            onChange={handleFieldChange}
            errors={formValidation.errors}
          />
        );
      case 2:
        return (
          <Step2
            hasChildrenOptions={hasChildren}
            petsOptions={pets}
            wantsChildrenOptions={wantsChildren}
            genderOptions={gender}
            educationOptions={education}
            genderIdentityOptions={genderEntity}
            sexualOrientationOptions={sexualOrientation}
            habitsOptions={habits}
            relationshipTypeOptions={relationshipType}
            relationshipModelOptions={relationshipModel}
            formData={formData}
            onChange={handleFieldChange}
            onSkip={skipStep}
            errors={formValidation.errors}
          />
        );
      case 3:
        return (
          <Step3
            formData={formData}
            religionOptions={religion}
            onChange={handleFieldChange}
            interests={interests}
            errors={formValidation.errors}
          />
        );
      case 4:
        return (
          <Step4
            formData={formData}
            onChange={handleFieldChange}
            onPasswordChange={(e) => {
              const { value } = e.target;
              const event = {
                target: { name: 'password', value }
              } as React.ChangeEvent<HTMLInputElement>;
              handleFieldChange(event);
            }}
            password={password}
            passwordValidation={passwordValidation}
            errors={formValidation.errors}
          />
        )

      case 5:
        return <Step5
          isSubmitting={isSubmitting}
          submitError={submitError}
          submitSuccess={submitSuccess}
          onSubmit={submitForm} />;
      default:
        return null;
    }
  };

  return (
    <main className='bg-[var(--background-dark)] overflow-x-hidden w-full relative flex flex-col min-h-screen font-display'>
      {/* Header con botón de retroceso */}
      <div className="flex items-center p-4 pb-2 justify-between">
        <div
          onClick={handlePrev}
          className={`text-primary flex size-12 shrink-0 items-center cursor-pointer transition-opacity ${currentStep === 1 || isPrevDisabled ? 'invisible opacity-0' : 'opacity-100'
            }`}
        >
          <ChevronLeft className="text-[var(--primary)] h-10 w-10" />
        </div>
        <h2 className="text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center pr-12">
          Registro
        </h2>
        {
          currentStep === 2 || currentStep === 3 &&
          <button
            type="button"
            onClick={skipStep}
            className="text-[var(--primary)] text-sm font-medium hover:opacity-80 transition-opacity px-3 py-1 rounded-lg hover:bg-[var(--primary)]/10"
          >
            Omitir
          </button>
        }
      </div>

      {/* Barra de progreso */}
      <div className="flex flex-col gap-3 p-4">
        <div className="flex gap-6 justify-between items-end">
          <p className="text-white text-base font-medium leading-normal">
            {getStepTitle()}
          </p>
          <p className="text-white/60 text-sm font-normal leading-normal">
            Paso {currentStep} de {totalSteps}
          </p>
        </div>
        <div className="rounded-full bg-[var(--primary)]/20 h-2 w-full overflow-hidden">
          <div
            className="h-full rounded-full bg-[var(--primary)] transition-all duration-500 ease-out"
            style={{ width: `${getProgressPercentage()}%` }}
          ></div>
        </div>
      </div>

      {/* Título y subtítulo */}
      <div className="px-4">
        <h1 className="text-white tracking-tight text-[32px] font-bold leading-tight pt-6 pb-2">
          {getStepTitle()}
        </h1>
        <p className="text-white/70 text-base font-normal leading-relaxed pb-6">
          {getStepSubtitle()}
        </p>
      </div>

      {/* Contenido del formulario */}
      <form onSubmit={handleSubmit} className="flex-1 px-4">
        <div className="form-container transition-all duration-300 ease-out">
          {renderStepContent()}
        </div>

        {/* Botones de navegación */}
        <div className="mt-auto px-4 pb-10 pt-6">
          {currentStep < 5 ? (
            <button
              type="submit"
              disabled={isNextDisabled}
              className={`w-full text-white font-bold text-lg h-16 rounded-full shadow-lg flex items-center justify-center gap-2 transition-all ${isNextDisabled
                  ? 'bg-gray-600 cursor-not-allowed opacity-50'
                  : 'bg-[var(--primary)] shadow-[var(--primary)]/20 active:scale-95 hover:opacity-90'
                }`}
            >
              {currentStep === 4 ? (
                <>
                  Crear cuenta
                  <Check className="material-symbols-outlined" />
                </>
              ) : (
                <>
                  Siguiente
                  <ArrowRight className="material-symbols-outlined" />
                </>
              )}
            </button>
          ) : (
            <button
              type="button"
              disabled={!submitSuccess || submitError !== null}
              onClick={() => window.location.href = '/'}
              className="w-full bg-[var(--primary)] text-white font-bold text-lg h-16 rounded-full shadow-lg shadow-[var(--primary)]/20 active:scale-95 transition-transform flex items-center justify-center gap-2 hover:opacity-90"
            >
              Comenzar a usar
            </button>
          )}
        </div>
      </form>

      <div className="h-5 bg-transparent"></div>

      {/* Estilos inline para las transiciones */}
      <style>{`
        .form-container {
          transition: transform 0.3s ease-out, opacity 0.3s ease-out;
        }
        input[type="date"]::-webkit-calendar-picker-indicator {
          filter: invert(1);
          opacity: 0.5;
          cursor: pointer;
        }
        input[type="date"]::-webkit-calendar-picker-indicator:hover {
          opacity: 0.8;
        }
      `}</style>
    </main>
  );
};

export default RegisterPage;