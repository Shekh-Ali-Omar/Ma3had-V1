import { useState, useRef, useEffect } from 'react';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';

/**
 * Professional phone input with flags + search
 * - Fully styled to match site identity (green/gold)
 * - Default: Algeria (dz) / +213
 * - Stores values as: phoneCountryCode (+213) + phone (national number)
 * - RTL-friendly with LTR for numbers
 */
const PhoneInputField = ({
  label,
  phone,
  phoneCountryCode,
  onChange,
  placeholder = 'رقم الهاتف',
  required = false,
  error,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isOpen]);

  // Build full phone number for react-phone-input-2
  const getFullPhone = () => {
    const code = phoneCountryCode?.replace('+', '') || '213';
    const num = phone || '';
    return code + num;
  };

  const handleChange = (value, countryData) => {
    const dialCode = countryData?.dialCode ? String(countryData.dialCode) : '213';
    const cc = `+${dialCode}`;
    const national = value?.startsWith(dialCode) ? value.slice(dialCode.length) : value;
    onChange({ phoneCountryCode: cc, phone: national || '' });
  };

  return (
    <div className="w-full phone-input-wrapper" ref={containerRef}>
      {label && (
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          {label}
          {required && <span className="text-red-500 mr-1">*</span>}
        </label>
      )}
      <div className={`phone-input-container ${error ? 'error' : ''}`}>
        <PhoneInput
          country="dz"
          value={getFullPhone()}
          onChange={handleChange}
          enableSearch={false}
          specialLabel=""
          inputProps={{
            name: 'phone',
            required,
            autoComplete: 'tel',
            placeholder,
          }}
          containerClass="w-full"
          inputClass="phone-input-field"
          buttonClass="phone-input-button"
          dropdownClass="phone-input-dropdown"
          onOpen={() => setIsOpen(true)}
          onClose={() => setIsOpen(false)}
        />
      </div>
      {error && (
        <p className="mt-1 text-sm text-red-600">{error}</p>
      )}
    </div>
  );
};

export default PhoneInputField;
