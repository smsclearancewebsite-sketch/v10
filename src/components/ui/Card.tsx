import { ReactNode } from 'react';

interface CardProps { children: ReactNode; className?: string; hover?: boolean; gradient?: boolean; }

export function Card({ children, className = '', hover = true, gradient = false }: CardProps) {
  const baseStyles = 'rounded-2xl overflow-hidden relative';
  const hoverStyles = hover ? 'transition-all duration-300 hover:-translate-y-1' : '';
  const background = gradient ? 'accent-card' : 'card-surface';
  return <div className={`${baseStyles} ${hoverStyles} ${background} ${className}`}>{children}</div>;
}
