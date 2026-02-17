import type { InputHTMLAttributes } from 'react';

type FieldInputProps = {
  label: string;

  error?: string;
} & InputHTMLAttributes<HTMLInputElement>;

export default function FieldInput({
  label,
  error,
  ...inputProps
}: FieldInputProps) {
  return (
    <div className="flex flex-col gap-1 px-4 py-4">
      <label
        className="text-sm font-medium text-gray-700"
        htmlFor={inputProps.name}
      >
        {label}
      </label>
      <input
        id={inputProps.name}
        {...inputProps}
        className={`
          w-full
          rounded-lg
          px-4 py-2
          bg-gray-100
          shadow-inner
          border border-gray-300
          focus:outline-none
          focus:ring-2 focus:ring-slate-500
          ${error ? 'ring-2 ring-red-400' : ''}
        `}
      />
      {error && <p className="mt-1 text-sm text-red-700">{error}</p>}
    </div>
  );
}
