/*
 * From Uiverse.io by Yaya12085 - https://uiverse.io/Yaya12085/rude-mouse-79
 * MIT License, Copyright (c) Yaya12085 (Yaya Mohamed)
 */

"use client";

export interface SegmentedRadioOption<T extends string = string> {
  value: T;
  label: string;
}

interface SegmentedRadioProps<T extends string = string> {
  name: string;
  options: Array<SegmentedRadioOption<T>>;
  value: T;
  onChange: (value: T) => void;
  ariaLabel?: string;
  className?: string;
}

export function SegmentedRadio<T extends string = string>({
  name,
  options,
  value,
  onChange,
  ariaLabel,
  className = "",
}: SegmentedRadioProps<T>) {
  return (
    <div
      className={`uiverse-rude-mouse-radio ${className}`.trim()}
      role="radiogroup"
      aria-label={ariaLabel}
    >
      {options.map((option) => (
        <label key={option.value} className="uiverse-rude-mouse-option">
          <input
            type="radio"
            name={name}
            value={option.value}
            checked={value === option.value}
            onChange={() => onChange(option.value)}
          />
          <span className="uiverse-rude-mouse-name">{option.label}</span>
        </label>
      ))}
    </div>
  );
}
