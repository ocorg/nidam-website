type BadgeVariant = 'default' | 'secondary' | 'outline' | 'navy';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  children?: React.ReactNode;
}

const variantClasses: Record<BadgeVariant, string> = {
  default:
    'bg-[#F0FBF3] text-[#059429] border border-green-200',
  secondary:
    'bg-[#F0FBF3] text-[#059429] border border-green-200',
  outline:
    'bg-transparent text-[#1B2D4F] border border-[#1B2D4F]',
  navy:
    'bg-[#1B2D4F] text-white border border-transparent',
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
