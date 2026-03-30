'use client';

import { useFormStore } from '@/store/useFormStore';
import { Check } from 'lucide-react';

const ProgressBar = () => {
  const currentStep = useFormStore((state) => state.currentStep);
  const steps = [1, 2, 3, 4];
  const progressPercent = ((currentStep - 1) / (steps.length - 1)) * 100;

  return (
    <div className="progress-container">
      <div className="progress-line"></div>
      <div 
        className="progress-line-active" 
        style={{ width: `${progressPercent}%` }}
      ></div>
      {steps.map((step) => {
        const isActive = step === currentStep;
        const isCompleted = step < currentStep;

        return (
          <div 
            key={step} 
            className={`step-circle ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}
          >
            {isCompleted ? <Check size={16} /> : step}
          </div>
        );
      })}
    </div>
  );
};

export default ProgressBar;
