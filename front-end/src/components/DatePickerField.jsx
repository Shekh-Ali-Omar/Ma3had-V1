import { forwardRef } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { FiCalendar } from 'react-icons/fi';

/**
 * DatePickerField - Professional date picker with Arabic support
 * Matches site identity: green/gold colors, smooth transitions
 */
const DatePickerField = forwardRef(({
  label,
  value,
  onChange,
  placeholder = 'اختر التاريخ',
  required = false,
  error,
  maxDate,
  minDate,
  className = '',
  ...props
}, ref) => {
  // Convert string to Date object
  const dateValue = value ? (typeof value === 'string' ? new Date(value) : value) : null;

  const handleChange = (date) => {
    if (onChange) {
      // Return ISO string for form compatibility
      onChange(date ? date.toISOString().split('T')[0] : '');
    }
  };

  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          {label}
          {required && <span className="text-red-500 mr-1">*</span>}
        </label>
      )}
      <div className="relative">
        <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 z-10 pointer-events-none">
          <FiCalendar className="w-5 h-5" />
        </div>
        <DatePicker
          ref={ref}
          selected={dateValue}
          onChange={handleChange}
          dateFormat="yyyy-MM-dd"
          placeholderText={placeholder}
          maxDate={maxDate}
          minDate={minDate}
          className={`
            w-full
            ${error ? 'error' : ''}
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

DatePickerField.displayName = 'DatePickerField';

export default DatePickerField;

