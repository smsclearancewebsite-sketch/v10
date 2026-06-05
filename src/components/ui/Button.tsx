import { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'outline';
  href?: string;
  onClick?: () => void;
  className?: string;
  icon?: ReactNode;
  external?: boolean;
}

export function Button({
  children,
  variant = 'primary',
  href,
  onClick,
  className = '',
  icon,
  external = false,
}: ButtonProps) {
  const baseStyles =
    'inline-flex items-center justify-center gap-3 px-9 py-4 rounded-xl text-base font-bold transition-all duration-300 hover:-translate-y-1';

  const variants = {
    primary:
      'bg-gradient-to-br from-[#C9A84C] to-[#a07c30] text-[#0a0a0a] shadow-[0_6px_25px_rgba(201,168,76,0.4)] hover:shadow-[0_10px_35px_rgba(201,168,76,0.6)]',
    outline:
      'bg-transparent text-[#C9A84C] border-2 border-[#C9A84C] hover:bg-[rgba(201,168,76,0.1)]',
  };

  const combinedClassName = `${baseStyles} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <a
        href={href}
        className={combinedClassName}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
      >
        {icon && <span className="w-5 h-5">{icon}</span>}
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={combinedClassName}>
      {icon && <span className="w-5 h-5">{icon}</span>}
      {children}
    </button>
  );
}
