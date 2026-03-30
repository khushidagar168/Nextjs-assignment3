'use client';

import { useForm } from 'react-hook-form';
import { useFormStore } from '@/store/useFormStore';
import { FormData } from '@/types/form';

const FormStep2 = () => {
  const { formData, setFormData, nextStep, prevStep } = useFormStore();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Pick<FormData, 'streetAddress' | 'city' | 'zipCode' | 'country'>>({
    defaultValues: {
      streetAddress: formData.streetAddress,
      city: formData.city,
      zipCode: formData.zipCode,
      country: formData.country,
    },
  });

  const onSubmit = (data: Pick<FormData, 'streetAddress' | 'city' | 'zipCode' | 'country'>) => {
    setFormData(data);
    nextStep();
  };

  const countries = [
    'United States', 'United Kingdom', 'Canada', 'Australia', 'India', 'Germany', 'France'
  ];

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="fade-in">
      <div className="input-group">
        <label htmlFor="streetAddress">Street Address</label>
        <input
          id="streetAddress"
          placeholder="123 Main St"
          {...register('streetAddress', { required: 'Street address is required' })}
        />
        {errors.streetAddress && <span className="error-message">{errors.streetAddress.message}</span>}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
        <div className="input-group">
          <label htmlFor="city">City</label>
          <input
            id="city"
            placeholder="New York"
            {...register('city', { required: 'City is required' })}
          />
          {errors.city && <span className="error-message">{errors.city.message}</span>}
        </div>

        <div className="input-group">
          <label htmlFor="zipCode">Zip Code</label>
          <input
            id="zipCode"
            placeholder="10001"
            {...register('zipCode', { 
              required: 'Zip code is required',
              pattern: {
                value: /^\d+$/,
                message: 'Must be numeric',
              }
            })}
          />
          {errors.zipCode && <span className="error-message">{errors.zipCode.message}</span>}
        </div>
      </div>

      <div className="input-group">
        <label htmlFor="country">Country</label>
        <select
          id="country"
          {...register('country', { required: 'Country is required' })}
        >
          <option value="">Select a country</option>
          {countries.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        {errors.country && <span className="error-message">{errors.country.message}</span>}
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

export default FormStep2;
