import * as React from 'react';

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    const fileInputClasses =
      type === 'file'
        ? 'file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100'
        : '';
    const colorInputClasses = type === 'color' ? 'p-0.5' : 'px-3 py-2';

    return (
      <input
        type={type}
        className={`flex h-10 w-full rounded-md border border-gray-300 dark:border-gray-600 bg-transparent dark:bg-gray-700 ${colorInputClasses} text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 ${fileInputClasses} ${className}`}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = 'Input';

export { Input };