import { cn } from '../../lib/utils';
import { CATEGORIES } from '../../lib/constants';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'income' | 'expense' | 'category' | 'default';
  category?: string;
  className?: string;
}

export default function Badge({ children, variant = 'default', category, className }: BadgeProps) {
  const baseClasses = 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium transition-colors';

  const variantClasses = {
    income: 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20',
    expense: 'bg-rose-500/15 text-rose-400 border border-rose-500/20',
    default: 'bg-slate-500/15 text-slate-400 border border-slate-500/20',
    category: '',
  };

  const getCategoryStyle = () => {
    if (!category) return variantClasses.default;
    const cat = (CATEGORIES as Record<string, { color: string; emoji: string }>)[category];
    if (!cat) return variantClasses.default;
    return `border border-[${cat.color}]/20 text-[${cat.color}]`;
  };

  return (
    <span
      className={cn(
        baseClasses,
        variant === 'category' ? getCategoryStyle() : variantClasses[variant],
        className
      )}
      style={
        variant === 'category' && category
          ? {
              borderColor: `${(CATEGORIES as Record<string, { color: string; emoji: string }>)[category]?.color || '#94a3b8'}33`,
              color: (CATEGORIES as Record<string, { color: string; emoji: string }>)[category]?.color || '#94a3b8',
              backgroundColor: `${(CATEGORIES as Record<string, { color: string; emoji: string }>)[category]?.color || '#94a3b8'}15`,
            }
          : undefined
      }
    >
      {children}
    </span>
  );
}
