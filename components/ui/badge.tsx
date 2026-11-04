type BadgeVariant = 'default' | 'secondary' | 'outline' | 'navy';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  children?: React.ReactNode;
}

const variantClasses: Record<BadgeVariant, string> = {
  default:
    'bg-nidam-green-soft text-nidam-green-darker border border-green-200',
  secondary:
    'bg-nidam-green-soft text-nidam-green-darker border border-green-200',
  outline:
    'bg-transparent text-nidam-navy border border-nidam-navy',
  navy:
    'bg-nidam-navy text-white border border-transparent',
};

export function Badge({ variant = 'default', className = '', children, ...props }: BadgeProps) {
  return (
    <span
      className={`
        inline-flex items-center
        rounded-full px-3 py-1
        text-xs font-medium
        ${variantClasses[variant]}
        ${className}
      `}
      {...props}
    >
      {children}
    </span>
  );
}
