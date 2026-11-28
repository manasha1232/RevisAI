import React from 'react';

interface AcademicBadgeProps {
  label: string;
  variant?: 'primary' | 'warning' | 'critical' | 'neutral' | 'success';
  size?: 'sm' | 'md';
  className?: string;
}

export const AcademicBadge: React.FC<AcademicBadgeProps> = ({
  label,
  variant = 'neutral',
  size = 'md',
  className = '',
}) => {
  const variantStyles = {
    primary: 'bg-primary-light text-primary border-primary/20',
    warning: 'bg-warning-light text-warning-foreground border-warning/30',
    critical: 'bg-critical-light text-critical-foreground border-critical/30',
    neutral: 'bg-subtle text-secondary-foreground border-border',
    success: 'bg-[#EBF7EE] text-[#1E6B35] border-[#BCE8C7]',
  };

  const sizeStyles = {
    sm: 'text-[11px] px-2 py-0.5',
    md: 'text-xs px-2.5 py-1',
  };

  return (
    <span
      className={`inline-flex items-center font-mono font-medium rounded border uppercase tracking-wider ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
    >
      {label}
    </span>
  );
};
