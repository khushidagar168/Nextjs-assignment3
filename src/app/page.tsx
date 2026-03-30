'use client';

import { useFormStore } from '@/store/useFormStore';
import { motion, AnimatePresence } from 'framer-motion';
import ProgressBar from '@/components/ProgressBar';
import FormStep1 from '@/components/FormStep1';
import FormStep2 from '@/components/FormStep2';
import FormStep3 from '@/components/FormStep3';
import FormStep4 from '@/components/FormStep4';

export default function Home() {
  const currentStep = useFormStore((state) => state.currentStep);

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <FormStep1 key="step1" />;
      case 2:
        return <FormStep2 key="step2" />;
      case 3:
        return <FormStep3 key="step3" />;
      case 4:
        return <FormStep4 key="step4" />;
      default:
        return <FormStep1 key="step1" />;
    }
  };

  return (
    <main className="form-container">
      <h1 style={{ marginBottom: '8px', fontSize: '1.875rem', fontWeight: 700 }}>
        {currentStep === 4 ? 'Confirm Details' : 'Create Account'}
      </h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '32px', fontSize: '0.875rem' }}>
        {currentStep === 4 
          ? 'Please review your information before submitting.' 
          : `Step ${currentStep} of 4: Enter your details below.`}
      </p>

      <ProgressBar />

      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -20, opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
        >
          {renderStep()}
        </motion.div>
      </AnimatePresence>
    </main>
  );
}
