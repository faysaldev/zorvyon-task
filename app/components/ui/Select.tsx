'use client';

import { useState, useRef, useEffect } from 'react';
import { cn } from '../../lib/utils';

interface SelectOption {
  value: string;
  label: string;
  icon?: string;
}

interface CustomSelectProps {
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  id?: string;
  className?: string;
  width?: string;
}

export default function Select({
  options,
  value,
  onChange,
  placeholder = 'Select...',
  id,
  className,
  width = 'w-44',
}: CustomSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((o) => o.value === value);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, []);

  return (
    <div ref={containerRef} className={cn('relative', width, className)} id={id}>
      {/* Trigger */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          'w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer',
          'select-trigger border',
          isOpen
            ? 'border-violet-500/40 ring-2 ring-violet-500/20 select-trigger-open'
            : 'border-[var(--select-border)] hover:border-[var(--select-border-hover)]'
        )}
      >
        <span className={cn(
          'truncate flex items-center gap-2',
          selectedOption ? 'text-[var(--text-primary)]' : 'text-[var(--text-muted)]'
        )}>
          {selectedOption?.icon && <span className="text-base">{selectedOption.icon}</span>}
          {selectedOption?.label || placeholder}
        </span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={cn(
            'shrink-0 text-[var(--text-muted)] transition-transform duration-200',
            isOpen && 'rotate-180'
          )}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute z-50 w-full mt-2 py-1.5 rounded-xl select-dropdown border border-[var(--select-border)] shadow-xl animate-dropdown overflow-hidden">
          <div className="max-h-60 overflow-y-auto custom-scrollbar">
            {options.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => {
                  onChange(option.value);
                  setIsOpen(false);
                }}
                className={cn(
                  'w-full flex items-center gap-2.5 px-3.5 py-2.5 text-sm transition-all duration-150 cursor-pointer text-left',
                  option.value === value
                    ? 'select-option-active font-medium'
                    : 'select-option'
                )}
              >
                {option.icon && <span className="text-base">{option.icon}</span>}
                <span className="truncate">{option.label}</span>
                {option.value === value && (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="ml-auto shrink-0 text-violet-400"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
