'use client';

import { useForm } from 'react-hook-form';
import { useFormStore } from '@/store/useFormStore';
import { FormData } from '@/types/form';

const FormStep3 = () => {
  const { formData, setFormData, nextStep, prevStep } = useFormStore();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<Pick<FormData, 'username' | 'password' | 'confirmPassword'>>({
    defaultValues: {
      username: formData.username,
      password: formData.password,
      confirmPassword: formData.confirmPassword,
    },
  });

  const onSubmit = (data: Pick<FormData, 'username' | 'password' | 'confirmPassword'>) => {
    setFormData(data);
    nextStep();
  };

  const password = watch('password');

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="fade-in">
      <div className="input-group">
        <label htmlFor="username">Username</label>
        <input
          id="username"
          placeholder="johndoe123"
          {...register('username', { required: 'Username is required' })}
        />
        {errors.username && <span className="error-message">{errors.username.message}</span>}
      </div>

      <div className="input-group">
        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          placeholder="••••••••"
          {...register('password', { 
            required: 'Password is required',
            minLength: { value: 8, message: 'Password must be at least 8 characters' }
          })}
        />
        {errors.password && <span className="error-message">{errors.password.message}</span>}
      </div>

      <div className="input-group">
        <label htmlFor="confirmPassword">Confirm Password</label>
        <input
          id="confirmPassword"
          type="password"
          placeholder="••••••••"
          {...register('confirmPassword', { 
            required: 'Please confirm your password',
            validate: (value) => value === password || 'Passwords do not match'
          })}
        />
        {errors.confirmPassword && <span className="error-message">{errors.confirmPassword.message}</span>}
      </div>

      <div className="btn-container">
        <button type="button" onClick={prevStep} className="btn-secondary">
          Go Back
        </button>
        <button type="submit" className="btn-primary">
          Next Step
        </button>
      </div>
    </form>
  );
};

export default FormStep3;
