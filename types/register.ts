import { UserType } from "./user";

export type PasswordValidation = {
  hasMinLength: boolean;
  hasUppercase: boolean;
  hasLowercase: boolean;
  hasNumber: boolean;
  hasSpecialChar: boolean;
  strength: 'débil' | 'media' | 'fuerte';
  score: number;
}

export type StepProps = {
  formData: UserType;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  onSkip?: () => void;
  passwordValidation?: PasswordValidation;
  onFileChange?: (name: string, files: File | File[] | null) => void;
}