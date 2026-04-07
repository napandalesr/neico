import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { UserType } from '@/types/user';

interface RegisterState {
  currentStep: number;
  formData: Partial<UserType>;
  password: string;
  isLoading: boolean;
  error: string | null;
  isSubmitted: boolean;
  visitedSteps: number[];
}

const initialState: RegisterState = {
  currentStep: 1,
  formData: {
    terms: false,
  },
  password: '',
  isLoading: false,
  error: null,
  isSubmitted: false,
  visitedSteps: [1],
};

const registerSlice = createSlice({
  name: 'register',
  initialState,
  reducers: {
    setCurrentStep: (state, action: PayloadAction<number>) => {
      state.currentStep = action.payload;
      // Agregar a visitedSteps si no existe
      if (!state.visitedSteps.includes(action.payload)) {
        state.visitedSteps.push(action.payload);
      }
    },
    
    setFormData: (state, action: PayloadAction<Partial<UserType>>) => {
      state.formData = { ...state.formData, ...action.payload };
    },
    
    setPassword: (state, action: PayloadAction<string>) => {
      state.password = action.payload;
    },
    
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    
    setSubmitted: (state, action: PayloadAction<boolean>) => {
      state.isSubmitted = action.payload;
    },
    
    resetForm: () => initialState,
    
    goToNextStep: (state) => {
      const nextStep = state.currentStep + 1;
      if (nextStep <= 5) {
        state.currentStep = nextStep;
        if (!state.visitedSteps.includes(nextStep)) {
          state.visitedSteps.push(nextStep);
        }
      }
    },
    
    goToPrevStep: (state) => {
      const prevStep = state.currentStep - 1;
      if (prevStep >= 1) {
        state.currentStep = prevStep;
      }
    },
  },
});

export const {
  setCurrentStep,
  setFormData,
  setPassword,
  setLoading,
  setError,
  setSubmitted,
  resetForm,
  goToNextStep,
  goToPrevStep,
} = registerSlice.actions;

export default registerSlice.reducer;