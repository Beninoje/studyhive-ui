import React from 'react';
import { motion } from 'framer-motion';

type Props = {
  step: number;
};

const OnboardingStepIdentifier = ({ step }: Props) => {
  const steps = [0, 1, 2, 3, 4];

  return (
    <div className="flex justify-center gap-2 items-center">
      {steps.map((stepIndex) => (
        <motion.div
          key={stepIndex}
          initial={{ scale: 0.6, opacity: 0.6 }}
          animate={{
            scale: step === stepIndex ? 1 : 1,  
            opacity: step === stepIndex ? 1 : 0.6,  
            transition: { duration: 1 },  
          }}
          className={`${
            step === stepIndex
              ? 'bg-white h-1.5 w-5 rounded-full'  
              : 'bg-zinc-300 h-1.5 w-1.5 rounded-full' 
          }`}
        ></motion.div>
      ))}
    </div>
  );
};

export default OnboardingStepIdentifier;
