'use client';

import { useApp } from '../providers/AppProvider';
import { CATEGORIES } from '../../lib/constants';
import Select from '../ui/Select';

export default function TransactionFilters() {
  const { state, dispatch } = useApp();

  const categoryOptions = [
    { value: 'all', label: 'All Categories', icon: '📋' },
    ...Object.entries(CATEGORIES).map(([name, { emoji }]) => ({
      value: name,
      label: name,
      icon: emoji,
    })),
  ];

  const typeOptions = [
    { value: 'all', label: 'All Types', icon: '🔄' },
    { value: 'income', label: 'Income', icon: '↗' },
    { value: 'expense', label: 'Expense', icon: '↙' },
  ];

  return (
    <div className="flex flex-col sm:flex-row gap-3">
      {/* Search */}
      <div className="relative flex-1">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
        >
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <input
          id="search-transactions"
          type="text"
          placeholder="Search transactions..."
          value={state.filters.searchQuery}
          onChange={(e) => dispatch({ type: 'SET_FILTERS', payload: { searchQuery: e.target.value } })}
          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[var(--input-bg)] border border-[var(--input-border)] text-[var(--text-primary)] text-sm placeholder-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-violet-500/40 focus:border-violet-500/40 transition-all"
        />
      </div>

      {/* Category filter */}
      <Select
        id="filter-category"
        options={categoryOptions}
        value={state.filters.category}
        onChange={(val) => dispatch({ type: 'SET_FILTERS', payload: { category: val } })}
        width="w-full sm:w-48"
      />

      {/* Type filter */}
      <Select
        id="filter-type"
        options={typeOptions}
        value={state.filters.type}
        onChange={(val) => dispatch({ type: 'SET_FILTERS', payload: { type: val } })}
        width="w-full sm:w-40"
      />

      {/* Sort */}
      <div className="flex gap-2">
        <button
          onClick={() =>
            dispatch({
              type: 'SET_FILTERS',
              payload: {
                sortBy: state.filters.sortBy === 'date' ? 'amount' : 'date',
              },
            })
          }
          className="px-3 py-2.5 rounded-xl bg-[var(--sort-btn-bg)] border border-[var(--sort-btn-border)] text-sm text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--sort-btn-hover)] transition-all cursor-pointer"
          title={`Sort by ${state.filters.sortBy === 'date' ? 'amount' : 'date'}`}
        >
          {state.filters.sortBy === 'date' ? '📅' : '💵'}
        </button>
        <button
          onClick={() =>
            dispatch({
              type: 'SET_FILTERS',
              payload: {
                sortOrder: state.filters.sortOrder === 'asc' ? 'desc' : 'asc',
              },
            })
          }
          className="px-3 py-2.5 rounded-xl bg-[var(--sort-btn-bg)] border border-[var(--sort-btn-border)] text-sm text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--sort-btn-hover)] transition-all cursor-pointer"
          title={`Order: ${state.filters.sortOrder}`}
        >
          {state.filters.sortOrder === 'asc' ? '↑' : '↓'}
        </button>
      </div>
    </div>
  );
}
