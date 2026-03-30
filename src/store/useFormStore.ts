import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { FormState, FormData } from '../types/form';

const initialData: FormData = {
  fullName: '',
  email: '',
  phoneNumber: '',
  streetAddress: '',
  city: '',
  zipCode: '',
  country: '',
  username: '',
  password: '',
  confirmPassword: '',
};

export const useFormStore = create<FormState>()(
  persist(
    (set) => ({
      formData: initialData,
      currentStep: 1,

      setFormData: (data) =>
        set((state) => ({
          formData: { ...state.formData, ...data },
        })),

      nextStep: () =>
        set((state) => ({
          currentStep: (Math.min(state.currentStep + 1, 4) as any),
        })),

      prevStep: () =>
        set((state) => ({
          currentStep: (Math.max(state.currentStep - 1, 1) as any),
        })),

      setStep: (step) =>
        set(() => ({
          currentStep: step,
        })),

      resetForm: () =>
        set(() => ({
          formData: initialData,
          currentStep: 1,
        })),
    }),
    {
      name: 'multi-step-form-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
