import { ReactNode } from 'react';

interface IconBoxProps {
  icon: ReactNode;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'solid' | 'gradient';
}

export function IconBox({
  icon,
  className = '',
  size = 'md',
  variant = 'solid',
}: IconBoxProps) {
  const sizes = {
    sm: 'w-12 h-12',
    md: 'w-[60px] h-[60px]',
    lg: 'w-[70px] h-[70px]',
  };

  const variants = {
    solid:
      'bg-gradient-to-br from-[rgba(201,168,76,0.15)] to-[rgba(201,168,76,0.05)] border border-[rgba(201,168,76,0.2)] text-[#C9A84C]',
    gradient:
      'bg-gradient-to-br from-[#C9A84C] to-[#a07c30] text-[#0a0a0a] shadow-[0_8px_25px_rgba(201,168,76,0.3)]',
  };

  return (
    <div
      className={`${sizes[size]} ${variants[variant]} rounded-[14px] flex items-center justify-center ${className}`}
    >
      <div className="w-6 h-6">{icon}</div>
    </div>
  );
}
