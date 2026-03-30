'use client';

import { useFormStore } from '@/store/useFormStore';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { CheckCircle2, Edit2 } from 'lucide-react';

const FormStep4 = () => {
  const { formData, prevStep, setStep, resetForm } = useFormStore();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = () => {
    console.log('Final Form Data:', formData);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="fade-in" style={{ textAlign: 'center', padding: '20px 0' }}>
        <div style={{ color: 'var(--success)', marginBottom: '24px', display: 'flex', justifyContent: 'center' }}>
          <CheckCircle2 size={64} />
        </div>
        <h2 style={{ marginBottom: '12px' }}>Registration Successful!</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '32px' }}>
          Your account has been created. Check the console for your data.
        </p>
        <button 
          onClick={resetForm} 
          className="btn-primary" 
          style={{ width: 'auto', padding: '12px 32px' }}
        >
          Start Over
        </button>
      </div>
    );
  }

  const sections = [
    {
      title: 'Personal Info',
      step: 1,
      items: [
        { label: 'Full Name', value: formData.fullName },
        { label: 'Email', value: formData.email },
        { label: 'Phone', value: formData.phoneNumber || 'Not provided' },
      ],
    },
    {
      title: 'Address',
      step: 2,
      items: [
        { label: 'Street', value: formData.streetAddress },
        { label: 'City', value: formData.city },
        { label: 'Zip Code', value: formData.zipCode },
        { label: 'Country', value: formData.country },
      ],
    },
    {
      title: 'Account',
      step: 3,
      items: [
        { label: 'Username', value: formData.username },
      ],
    },
  ];

  return (
    <div className="fade-in">
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '32px' }}>
        {sections.map((section) => (
          <div 
            key={section.title} 
            style={{ 
              background: 'rgba(255, 255, 255, 0.02)', 
              borderRadius: '16px', 
              padding: '16px',
              border: '1px solid var(--glass-border)'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <h3 style={{ fontSize: '0.875rem', color: 'var(--primary)', fontWeight: 600 }}>{section.title}</h3>
              <button 
                onClick={() => setStep(section.step as any)} 
                style={{ 
                  background: 'none', 
                  padding: '4px', 
                  width: 'auto', 
                  color: 'var(--text-secondary)' 
                }}
              >
                <Edit2 size={14} />
              </button>
            </div>
            <div style={{ display: 'grid', gap: '8px' }}>
              {section.items.map((item) => (
                <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>{item.label}</span>
                  <span style={{ fontWeight: 500 }}>{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="btn-container">
        <button type="button" onClick={prevStep} className="btn-secondary">
          Go Back
        </button>
        <button type="button" onClick={handleSubmit} className="btn-primary">
          Submit Registration
        </button>
      </div>
    </div>
  );
};

export default FormStep4;
