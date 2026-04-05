'use client';

import { usePathname } from 'next/navigation';
import { useApp } from '../providers/AppProvider';
import ThemeToggle from '../ui/ThemeToggle';
import Select from '../ui/Select';
import { Role } from '../../lib/types';

const pageConfig: Record<string, { title: string; subtitle: string }> = {
  '/dashboard': { title: 'Dashboard', subtitle: 'Your financial overview' },
  '/transactions': { title: 'Transactions', subtitle: 'Manage your financial records' },
  '/insights': { title: 'Insights', subtitle: 'Understand your spending patterns' },
};

const roleOptions = [
  { value: 'admin', label: 'Admin', icon: '👑' },
  { value: 'viewer', label: 'Viewer', icon: '👁️' },
];

export default function Header() {
  const { state, dispatch } = useApp();
  const pathname = usePathname();

  const { title, subtitle } = pageConfig[pathname] || pageConfig['/dashboard'];

  return (
    <header className="sticky top-0 z-20 flex items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 py-4 border-b border-[var(--divider)] bg-[var(--header-bg)] backdrop-blur-xl">
      <div className="ml-10 lg:ml-0">
        <h1 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)] tracking-tight">{title}</h1>
        {subtitle && <p className="text-sm text-[var(--text-muted)] mt-0.5">{subtitle}</p>}
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        {/* Role switcher */}
        <Select
          id="role-switcher"
          options={roleOptions}
          value={state.role}
          onChange={(val) => dispatch({ type: 'SET_ROLE', payload: val as Role })}
          width="w-32 sm:w-36"
        />

        {/* Role badge */}
        <span
          className={`hidden sm:inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${
            state.role === 'admin'
              ? 'bg-violet-500/15 text-violet-400 border border-violet-500/20'
              : 'bg-slate-500/15 text-slate-400 border border-slate-500/20'
          }`}
        >
          {state.role === 'admin' ? 'Full Access' : 'Read Only'}
        </span>

        <ThemeToggle />
      </div>
    </header>
  );
}
