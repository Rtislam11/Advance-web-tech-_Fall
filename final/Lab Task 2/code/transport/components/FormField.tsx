"use client";

import { useState } from "react";

type Props = {
  label: string;
  name: string;
  type?: string;
  value: string;
  placeholder?: string;
  options?: string[]; 
  error?: string;
  touched?: boolean;
  onChange: (value: string) => void;
  onBlur: () => void;
};

const baseClass =
  "w-full rounded-lg border bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2";

const stateClass = {
  normal: "border-gray-300 focus:ring-blue-500",
  error: "border-red-500 focus:ring-red-500",
  valid: "border-green-500 focus:ring-blue-500",
};

export default function FormField({
  label,
  name,
  type = "text",
  value,
  placeholder,
  options,
  error,
  touched = false,
  onChange,
  onBlur,
}: Props) {
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === "password";
  const state = !touched ? "normal" : error ? "error" : "valid";
  const className = baseClass + " " + stateClass[state];

  return (
    <div>
      <label htmlFor={name} className="mb-1 block text-sm font-medium text-gray-700">
        {label}
      </label>

      {options ? (
        <select
          id={name}
          name={name}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
          className={className}
        >
          <option value="">Choose one</option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>      ) : (
        <div className="relative">
          <input
            id={name}
            name={name}
            type={isPassword && showPassword ? "text" : type}
            value={value}
            placeholder={placeholder}
            onChange={(e) => onChange(e.target.value)}
            onBlur={onBlur}
            className={isPassword ? className + " pr-11" : className}
          />
          {isPassword && (
            <button
              type="button"
              aria-label={showPassword ? "Hide password" : "Show password"}
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 cursor-pointer px-3"
            >
              {showPassword ? "🙈" : "👁️"}
            </button>
          )}
        </div>
      )}

      {touched && error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
}
        