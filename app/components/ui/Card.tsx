import { cn } from '../../lib/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  padding?: 'sm' | 'md' | 'lg';
}

export default function Card({ children, className, hover = false, padding = 'md' }: CardProps) {
  const paddings = {
    sm: 'p-4',
    md: 'p-5 lg:p-6',
    lg: 'p-6 lg:p-8',
  };

  return (
    <div
      className={cn(
        'glass-card rounded-2xl border border-[var(--divider)]',
        paddings[padding],
        hover && 'hover:border-[var(--select-border-hover)] hover:shadow-lg hover:shadow-purple-500/5 transition-all duration-300 hover:-translate-y-0.5',
        className
      )}
    >
      {children}
    </div>
  );
}
