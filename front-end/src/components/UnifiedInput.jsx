import { forwardRef } from 'react';

/**
 * UnifiedInput - Input field component with consistent design
 * Matches site identity: green/gold colors, smooth transitions, RTL-friendly
 */
const UnifiedInput = forwardRef(({
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  required = false,
  error,
  icon: Icon,
  className = '',
  ...props
}, ref) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          {label}
          {required && <span className="text-red-500 mr-1">*</span>}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 z-10">
            <Icon className="w-5 h-5" />
          </div>
        )}
        <input
          ref={ref}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          className={`
            w-full px-4 py-3 pr-${Icon ? '12' : '4'}
            border-2 rounded-xl
            bg-white text-gray-900 placeholder-gray-400
            font-body text-base
            transition-all duration-200
            focus:outline-none focus:ring-2 focus:ring-primary focus:ring-opacity-20 focus:border-primary
            hover:border-gray-300
            ${error ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-gray-200'}
            ${className}
          `}
          {...props}
        />
      </div>
      {error && (
        <p className="mt-1 text-sm text-red-600">{error}</p>
      )}
    </div>
  );
});

UnifiedInput.displayName = 'UnifiedInput';

export default UnifiedInput;

