import React from 'react';
import { motion } from 'framer-motion';
import { Check, ChevronRight } from 'lucide-react';
import { cn } from '../../lib/utils';

const Stepper = ({ 
  steps, 
  currentStep, 
  onStepClick,
  orientation = 'horizontal',
  className 
}) => {
  return (
    <div className={cn(
      'flex',
      orientation === 'vertical' ? 'flex-col space-y-4' : 'items-center justify-between',
      className
    )}>
      {steps.map((step, index) => {
        const isCompleted = index < currentStep;
        const isCurrent = index === currentStep;
        const isUpcoming = index > currentStep;
        
        return (
          <React.Fragment key={step.id || index}>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className={cn(
                'flex items-center',
                orientation === 'vertical' ? 'flex-col text-center' : 'flex-1'
              )}
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onStepClick?.(index)}
                disabled={!onStepClick}
                className={cn(
                  'flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all duration-200',
                  isCompleted && 'bg-green-500 border-green-500 text-white',
                  isCurrent && 'bg-primary-500 border-primary-500 text-white',
                  isUpcoming && 'bg-white border-gray-300 text-gray-400',
                  onStepClick && 'cursor-pointer hover:shadow-md'
                )}
              >
                {isCompleted ? (
                  <Check className="w-5 h-5" />
                ) : (
                  <span className="text-sm font-semibold">{index + 1}</span>
                )}
              </motion.button>
              
              <div className={cn(
                'ml-3',
                orientation === 'vertical' && 'ml-0 mt-2'
              )}>
                <p className={cn(
                  'text-sm font-medium',
                  isCurrent && 'text-primary-600',
                  isCompleted && 'text-green-600',
                  isUpcoming && 'text-gray-400'
                )}>
                  {step.title}
                </p>
                {step.description && (
                  <p className="text-xs text-gray-500 mt-1">
                    {step.description}
                  </p>
                )}
              </div>
            </motion.div>
            
            {orientation === 'horizontal' && index < steps.length - 1 && (
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: isCompleted ? 1 : 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="flex-1 h-0.5 bg-gray-300 mx-4"
              >
                <div className={cn(
                  'h-full transition-all duration-300',
                  isCompleted ? 'bg-green-500' : 'bg-gray-300'
                )} />
              </motion.div>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

export default Stepper;
