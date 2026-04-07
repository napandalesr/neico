import { Check, XCircle } from 'lucide-react';
import React from 'react';

interface Step4Props {
  isSubmitting?: boolean;
  submitError?: string | null;
  submitSuccess?: boolean;
  onSubmit?: () => void;
}

const Step5: React.FC<Step4Props> = ({ 
  isSubmitting = false, 
  submitError = null, 
  submitSuccess = false,
  onSubmit 
}) => {
  return (
    <div className="space-y-6 px-4 py-8">
      {/* Estado de éxito */}
      {submitSuccess && (
        <div className="text-center space-y-4">
          <div className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mx-auto">
            <Check className="w-12 h-12 text-green-500" />
          </div>
          <h3 className="text-white text-2xl font-bold">¡Registro completo!</h3>
          <p className="text-white/70">
            Tu cuenta ha sido creada exitosamente. Redirigiendo...
          </p>
        </div>
      )}
      
      {/* Estado de error */}
      {submitError && !submitSuccess && (
        <div className="text-center space-y-4">
          <div className="w-24 h-24 bg-red-500/20 rounded-full flex items-center justify-center mx-auto">
            <XCircle className="w-12 h-12 text-red-500" />
          </div>
          <h3 className="text-white text-2xl font-bold">Error en el registro</h3>
          <p className="text-white/70">
            {submitError}
          </p>
          <button
            onClick={onSubmit}
            className="mt-4 px-6 py-3 bg-[var(--primary)] text-white rounded-lg hover:opacity-90"
          >
            Reintentar
          </button>
        </div>
      )}
      
      {/* Estado por defecto (antes de submit) */}
      {!submitSuccess && !submitError && (
        <div className="text-center space-y-6">
          <div className="w-24 h-24 bg-[var(--primary)]/20 rounded-full flex items-center justify-center mx-auto">
            <Check className="w-12 h-12 text-[var(--primary)]" />
          </div>
          
          <div className="space-y-4">
            <h3 className="text-white text-2xl font-bold">¡Estás a un paso!</h3>
            <p className="text-white/70">
              Revisa que toda tu información sea correcta antes de crear tu cuenta.
            </p>
          </div>
          
          <div className="bg-white/5 rounded-xl p-4 text-left">
            <h4 className="text-white font-medium mb-3">Resumen de tu perfil:</h4>
            <ul className="text-white/60 text-sm space-y-2">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-green-500" />
                <span>Información básica completa</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-green-500" />
                <span>Preferencias configuradas</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-green-500" />
                <span>Foto de perfil cargada</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-green-500" />
                <span>Contraseña segura</span>
              </li>
            </ul>
          </div>
          
          {isSubmitting ? (
            <div className="flex items-center justify-center gap-3">
              <span className="animate-spin rounded-full h-6 w-6 border-2 border-[var(--primary)] border-t-transparent"></span>
              <span className="text-white/70">Creando tu cuenta...</span>
            </div>
          ) : (
            <p className="text-white/50 text-sm">
              Al hacer clic en "Comenzar a usar", aceptas nuestros términos y crearás tu cuenta permanentemente.
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default Step5;