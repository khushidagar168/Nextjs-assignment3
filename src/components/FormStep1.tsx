'use client';

import { useForm } from 'react-hook-form';
import { useFormStore } from '@/store/useFormStore';
import { FormData } from '@/types/form';

const FormStep1 = () => {
  const { formData, setFormData, nextStep } = useFormStore();
  
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Pick<FormData, 'fullName' | 'email' | 'phoneNumber'>>({
    defaultValues: {
      fullName: formData.fullName,
      email: formData.email,
      phoneNumber: formData.phoneNumber,
    },
  });

  const onSubmit = (data: Pick<FormData, 'fullName' | 'email' | 'phoneNumber'>) => {
    setFormData(data);
    nextStep();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="fade-in">
      <div className="input-group">
        <label htmlFor="fullName">Full Name</label>
        <input
          id="fullName"
          placeholder="John Doe"
          {...register('fullName', { required: 'Full name is required' })}
        />
        {errors.fullName && <span className="error-message">{errors.fullName.message}</span>}
      </div>

      <div className="input-group">
        <label htmlFor="email">Email Address</label>
        <input
          id="email"
          type="email"
          placeholder="john@example.com"
          {...register('email', {
            required: 'Email is required',
            pattern: {
              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              message: 'Invalid email address',
            },
          })}
        />
        {errors.email && <span className="error-message">{errors.email.message}</span>}
      </div>

      <div className="input-group">
        <label htmlFor="phoneNumber">Phone Number (Optional)</label>
        <input
          id="phoneNumber"
          placeholder="+1 (555) 000-0000"
          {...register('phoneNumber')}
        />
      </div>

      <div className="btn-container">
        <button type="submit" className="btn-primary">
          Next Step
        </button>
      </div>
    </form>
  );
};

export default FormStep1;
