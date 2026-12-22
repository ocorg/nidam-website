import { forwardRef } from 'react';

type ButtonVariant = 'default' | 'outline' | 'ghost' | 'secondary';
type ButtonSize = 'default' | 'sm' | 'lg' | 'icon';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children?: React.ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  default:
    'bg-nidam-green-dark text-white hover:bg-nidam-green-darker border border-transparent',
  outline:
    'bg-transparent text-nidam-navy border border-nidam-navy hover:bg-nidam-navy hover:text-white',
  ghost:
    'bg-transparent text-nidam-navy hover:bg-nidam-green-soft border border-transparent',
  secondary:
    'bg-nidam-navy text-white hover:bg-nidam-navy-deep border border-transparent',
};

const sizeClasses: Record<ButtonSize, string> = {
  default: 'px-5 py-2.5 text-sm',
  sm: 'px-3 py-1.5 text-xs',
  lg: 'px-7 py-3.5 text-base',
  icon: 'p-2',
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'default', size = 'default', className = '', children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={`
          inline-flex items-center justify-center gap-2
          rounded-full font-semibold
          transition-all duration-200
          focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nidam-green focus-visible:ring-offset-2
          disabled:opacity-50 disabled:pointer-events-none
          ${variantClasses[variant]}
          ${sizeClasses[size]}
          ${className}
        `}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';

export { Button };
export type { ButtonProps };
