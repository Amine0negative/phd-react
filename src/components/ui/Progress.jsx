import React from 'react';
import { cn, getProgressColor } from '../../lib/utils';

const Progress = React.forwardRef(({ 
  className, 
  value = 0, 
  max = 100, 
  size = 'md',
  showValue = false,
  animated = true,
  ...props 
}, ref) => {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);
  
  const sizes = {
    sm: 'h-2',
    md: 'h-3',
    lg: 'h-4',
  };
  
  return (
    <div className="w-full">
      <div
        ref={ref}
        className={cn(
          'w-full bg-gray-200 rounded-full overflow-hidden',
          sizes[size],
          className
        )}
        {...props}
      >
        <div
          className={cn(
            'h-full bg-gradient-to-r from-primary-500 to-primary-600 rounded-full transition-all duration-500 ease-out',
            animated && 'animate-pulse',
            getProgressColor(percentage)
          )}
          style={{ width: `${percentage}%` }}
        />
      </div>
      {showValue && (
        <div className="mt-1 text-sm text-gray-600 text-right">
          {Math.round(percentage)}%
        </div>
      )}
    </div>
  );
});
Progress.displayName = 'Progress';

const CircularProgress = React.forwardRef(({ 
  className, 
  value = 0, 
  max = 100, 
  size = 120,
  strokeWidth = 8,
  showValue = true,
  animated = true,
  ...props 
}, ref) => {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;
  
  return (
    <div className="relative inline-flex items-center justify-center" ref={ref} {...props}>
      <svg
        width={size}
        height={size}
        className={cn('transform -rotate-90', className)}
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          fill="transparent"
          className="text-gray-200"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeDasharray={strokeDasharray}
          strokeDashoffset={strokeDashoffset}
          className={cn(
            'text-primary-600 transition-all duration-500 ease-out',
            animated && 'animate-pulse'
          )}
          style={{
            strokeLinecap: 'round',
          }}
        />
      </svg>
      {showValue && (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-lg font-semibold text-gray-900">
            {Math.round(percentage)}%
          </span>
        </div>
      )}
    </div>
  );
});
CircularProgress.displayName = 'CircularProgress';

export { Progress, CircularProgress };
