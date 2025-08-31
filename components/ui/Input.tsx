import { InputHTMLAttributes, forwardRef } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  prefix?: string;
  suffix?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className = '', label, error, prefix, suffix, ...props }, ref) => {
    const inputClasses = `
      block w-full px-3 py-2 bg-fuel-gray/50 border border-fuel-green/30 rounded-lg 
      text-white placeholder-gray-400 
      focus:outline-none focus:ring-2 focus:ring-fuel-green focus:border-fuel-green
      transition-all duration-200
      ${error ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : ''}
      ${className}
    `;

    return (
      <div className="space-y-1">
        {label && (
          <label className="block text-sm font-medium text-white">
            {label}
          </label>
        )}
        <div className="relative">
          {prefix && (
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <span className="text-gray-400 text-sm">{prefix}</span>
            </div>
          )}
          <input
            className={`${inputClasses} ${prefix ? 'pl-8' : ''} ${suffix ? 'pr-8' : ''}`}
            ref={ref}
            {...props}
          />
          {suffix && (
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
              <span className="text-gray-400 text-sm">{suffix}</span>
            </div>
          )}
        </div>
        {error && (
          <p className="text-red-500 text-xs">{error}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;