import React from 'react';
import { cn, getStatusColor } from '../../lib/utils';

const Badge = React.forwardRef(({ 
  className, 
  variant = 'default', 
  children, 
  ...props 
}, ref) => {
  const variants = {
    default: 'bg-gray-100 text-gray-800',
    primary: 'bg-primary-100 text-primary-800',
    secondary: 'bg-secondary-100 text-secondary-800',
    success: 'bg-success-100 text-success-800',
    danger: 'bg-danger-100 text-danger-800',
    warning: 'bg-accent-100 text-accent-800',
    outline: 'border border-gray-300 text-gray-700',
  };
  
  return (
    <span
      ref={ref}
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
});
Badge.displayName = 'Badge';

const StatusBadge = React.forwardRef(({ 
  className, 
  status, 
  children, 
  ...props 
}, ref) => {
  return (
    <Badge
      ref={ref}
      className={cn(getStatusColor(status), className)}
      {...props}
    >
      {children || status}
    </Badge>
  );
});
StatusBadge.displayName = 'StatusBadge';

export { Badge, StatusBadge };
