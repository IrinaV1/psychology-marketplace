'use client';

import { useEffect, useRef, useState } from 'react';
import css from './Filters.module.css';

interface FiltersProps {
  selectedSort: string;
  onSortChange: (value: string) => void;
}
const options = [
  { value: 'a-z', label: 'A to Z' },
  { value: 'z-a', label: 'Z to A' },
  { value: 'less', label: 'Less than 10$' },
  { value: 'greater', label: 'Greater than 10$' },
  { value: 'popular', label: 'Popular' },
  { value: 'not-popular', label: 'Not popular' },
  { value: 'all', label: 'Show all' },
] as const;

export default function Filters({ selectedSort, onSortChange }: FiltersProps) {
  const [isOpen, setIsOpen] = useState(false);
  const selectRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        selectRef.current &&
        !selectRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);
  const selectedOption = options.find(option => option.value === selectedSort);
  return (
    <div className={css.filters}>
      <p className={css.title}>Filters</p>

      <div className={css.selectWrapper} ref={selectRef}>
        <button
          type="button"
          className={css.select}
          onClick={() => setIsOpen(prev => !prev)}
          aria-expanded={isOpen}
        >
          {selectedOption?.label}

          <svg
            className={`${css.chevronIcon} ${isOpen ? css.rotated : ''}`}
            width="20"
            height="20"
          >
            <use href="/icons.svg#icon-chevron-down" />
          </svg>
        </button>

        <ul className={`${css.options} ${isOpen ? css.open : ''}`}>
          {options.map(option => (
            <li key={option.value}>
              <button
                type="button"
                className={`${css.option} ${
                  selectedSort === option.value ? css.active : ''
                }`}
                onClick={() => {
                  onSortChange(option.value);
                  setIsOpen(false);
                }}
              >
                {option.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
