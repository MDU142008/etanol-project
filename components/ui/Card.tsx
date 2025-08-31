import { HTMLAttributes, forwardRef } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'glass' | 'ethanol';
  padding?: 'sm' | 'md' | 'lg';
}

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className = '', variant = 'default', padding = 'md', children, ...props }, ref) => {
    const baseClasses = 'rounded-xl border transition-all duration-200';
    
    const variants = {
      default: 'bg-fuel-gray/70 border-fuel-green/30 backdrop-blur-sm',
      glass: 'bg-white/10 border-white/20 backdrop-blur-md',
      ethanol: 'bg-ethanol-gradient border-ethanol-light/50 backdrop-blur-sm'
    };

    const paddings = {
      sm: 'p-4',
      md: 'p-6', 
      lg: 'p-8'
    };

    const classes = `${baseClasses} ${variants[variant]} ${paddings[padding]} ${className}`;

    return (
      <div className={classes} ref={ref} {...props}>
        {children}
      </div>
    );
  }
);

Card.displayName = 'Card';

export default Card;