import { forwardRef } from 'react';

type ButtonVariant = 'primary' | 'outline' | 'ghost';

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, variant = 'primary', type = 'button', ...props },
    ref
  ) => {
    const getVariantClasses = () => {
      switch (variant) {
        case 'outline':
          return 'border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700';
        case 'ghost':
          return 'hover:bg-gray-200 dark:hover:bg-gray-700';
        case 'primary':
        default:
          return 'bg-blue-600 text-white hover:bg-blue-700 disabled:bg-blue-400';
      }
    };

    return (
      <button
        type={type}
        className={`inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors disabled:opacity-70 disabled:cursor-not-allowed ${getVariantClasses()} ${className}`}
        ref={ref}
        {...props}
      />
    );
  }
);

Button.displayName = 'Button';

export { Button };