export type FormStep = 1 | 2 | 3 | 4;

export interface FormData {
  // Step 1: Personal Information
  fullName: string;
  email: string;
  phoneNumber?: string;

  // Step 2: Address Details
  streetAddress: string;
  city: string;
  zipCode: string;
  country: string;

  // Step 3: Account Credentials
  username: string;
  password?: string; // Optional because we don't persist password state in some cases, but here we do
  confirmPassword?: string;
}

export interface FormState {
  formData: FormData;
  currentStep: FormStep;
  setFormData: (data: Partial<FormData>) => void;
  nextStep: () => void;
  prevStep: () => void;
  setStep: (step: FormStep) => void;
  resetForm: () => void;
}
