export const CATEGORIES = {
  'Food & Dining': { color: '#f97316', emoji: '🍔' },
  'Transportation': { color: '#3b82f6', emoji: '🚗' },
  'Shopping': { color: '#a855f7', emoji: '🛍️' },
  'Entertainment': { color: '#ec4899', emoji: '🎬' },
  'Bills & Utilities': { color: '#ef4444', emoji: '💡' },
  'Healthcare': { color: '#14b8a6', emoji: '🏥' },
  'Education': { color: '#6366f1', emoji: '📚' },
  'Salary': { color: '#22c55e', emoji: '💰' },
  'Freelance': { color: '#06b6d4', emoji: '💻' },
  'Investments': { color: '#eab308', emoji: '📈' },
  'Rent': { color: '#f43f5e', emoji: '🏠' },
  'Subscriptions': { color: '#8b5cf6', emoji: '📱' },
} as const;

export type CategoryName = keyof typeof CATEGORIES;

export const ITEMS_PER_PAGE = 10;

export const CHART_COLORS = {
  income: '#22c55e',
  expense: '#ef4444',
  balance: '#6366f1',
  primary: '#8b5cf6',
  grid: 'rgba(148, 163, 184, 0.1)',
};
