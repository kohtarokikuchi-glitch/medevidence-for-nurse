import React from 'react';

type Variant = 'primary' | 'secondary' | 'outline';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
  children: React.ReactNode;
}

const sizeClass: Record<Size, string> = {
  sm: 'px-5 py-2 text-sm min-h-[40px]',
  md: 'px-7 py-3 text-base min-h-[48px]',
  lg: 'px-8 py-4 text-lg min-h-[56px]',
};

const variantClass: Record<Variant, string> = {
  primary:
    'bg-blue-600 text-white shadow-md shadow-blue-600/20 hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-600/30 active:translate-y-[1px]',
  secondary:
    'bg-white text-slate-900 border border-slate-200 hover:border-slate-300 hover:bg-slate-50 active:translate-y-[1px]',
  outline:
    'bg-transparent text-blue-700 border border-blue-200 hover:border-blue-400 hover:bg-blue-50 active:translate-y-[1px]',
};

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  children,
  ...rest
}) => {
  return (
    <button
      type="button"
      className={[
        'inline-flex items-center justify-center gap-2 rounded-full font-bold tracking-wide',
        'transition-all duration-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-200',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        sizeClass[size],
        variantClass[variant],
        fullWidth ? 'w-full' : '',
        className,
      ].join(' ')}
      {...rest}
    >
      {children}
    </button>
  );
};
