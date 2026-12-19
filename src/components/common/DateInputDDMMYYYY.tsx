import React, { useRef } from 'react';
import { Calendar } from 'lucide-react';

export function formatDateDDMMYYYY(dateStr: string): string {
  if (!dateStr) return '';
  const trimmed = dateStr.trim();
  const isoMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
  if (isoMatch) {
    return `${isoMatch[3]}-${isoMatch[2]}-${isoMatch[1]}`;
  }
  return trimmed;
}

interface DateInputDDMMYYYYProps {
  value: string;
  onChange: (isoDate: string) => void;
  className?: string;
  iconClassName?: string;
  id?: string;
  name?: string;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  ariaLabel?: string;
}

export default function DateInputDDMMYYYY({
  value,
  onChange,
  className = '',
  iconClassName = 'text-slate-500',
  id,
  name,
  placeholder = 'DD-MM-YYYY',
  required,
  disabled,
  ariaLabel = 'Date in DD-MM-YYYY format',
}: DateInputDDMMYYYYProps) {
  const nativeInputRef = useRef<HTMLInputElement>(null);

  const openPicker = () => {
    const el = nativeInputRef.current as (HTMLInputElement & { showPicker?: () => void }) | null;
    if (!el || disabled) return;
    el.focus();
    try {
      el.showPicker?.();
    } catch {
      // Ignore if browser blocks showPicker outside supported gesture contexts
    }
  };

  return (
    <div className="relative w-full">
      <input
        type="text"
        readOnly
        tabIndex={-1}
        value={formatDateDDMMYYYY(value)}
        placeholder={placeholder}
        aria-hidden="true"
        className={`${className} pr-8 pointer-events-none select-none`}
      />
      <Calendar
        className={`w-4 h-4 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none ${iconClassName}`}
        aria-hidden="true"
      />
      <input
        ref={nativeInputRef}
        id={id}
        name={name}
        type="date"
        value={value}
        required={required}
        disabled={disabled}
        aria-label={ariaLabel}
        onChange={(e) => onChange(e.target.value)}
        onClick={openPicker}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
      />
    </div>
  );
}
