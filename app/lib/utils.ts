import { Transaction, MonthlyData, CategoryData } from './types';
import { CATEGORIES } from './constants';

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatCurrencyDetailed(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

export function formatShortDate(dateStr: string): string {
  const date = new Date(dateStr);
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
  }).format(date);
}

export function generateId(): string {
  return `txn_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
}

export function getMonthlyData(transactions: Transaction[]): MonthlyData[] {
  const monthMap = new Map<string, { income: number; expense: number }>();

  transactions.forEach((t) => {
    const date = new Date(t.date);
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    const current = monthMap.get(key) || { income: 0, expense: 0 };

    if (t.type === 'income') {
      current.income += t.amount;
    } else {
      current.expense += t.amount;
    }

    monthMap.set(key, current);
  });

  const sorted = Array.from(monthMap.entries()).sort(([a], [b]) => a.localeCompare(b));

  let runningBalance = 0;
  return sorted.map(([key, data]) => {
    runningBalance += data.income - data.expense;
    const date = new Date(key + '-01');
    return {
      month: new Intl.DateTimeFormat('en-US', { month: 'short' }).format(date),
      income: data.income,
      expense: data.expense,
      balance: runningBalance,
    };
  });
}

export function getCategoryData(transactions: Transaction[]): CategoryData[] {
  const catMap = new Map<string, number>();

  transactions
    .filter((t) => t.type === 'expense')
    .forEach((t) => {
      const current = catMap.get(t.category) || 0;
      catMap.set(t.category, current + t.amount);
    });

  return Array.from(catMap.entries())
    .map(([name, value]) => ({
      name,
      value,
      color: (CATEGORIES as Record<string, { color: string; emoji: string }>)[name]?.color || '#94a3b8',
    }))
    .sort((a, b) => b.value - a.value);
}

export function getTotalIncome(transactions: Transaction[]): number {
  return transactions.filter((t) => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
}

export function getTotalExpenses(transactions: Transaction[]): number {
  return transactions.filter((t) => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
}

export function getHighestSpendingCategory(transactions: Transaction[]): { name: string; amount: number } | null {
  const categories = getCategoryData(transactions);
  if (categories.length === 0) return null;
  return { name: categories[0].name, amount: categories[0].value };
}

export function getMonthlyChange(transactions: Transaction[]): number {
  const monthly = getMonthlyData(transactions);
  if (monthly.length < 2) return 0;
  const current = monthly[monthly.length - 1].expense;
  const previous = monthly[monthly.length - 2].expense;
  if (previous === 0) return 0;
  return ((current - previous) / previous) * 100;
}

export function getAverageTransaction(transactions: Transaction[]): number {
  if (transactions.length === 0) return 0;
  const total = transactions.reduce((sum, t) => sum + t.amount, 0);
  return total / transactions.length;
}

export function exportToCSV(transactions: Transaction[]): string {
  const headers = ['Date', 'Description', 'Category', 'Type', 'Amount'];
  const rows = transactions.map((t) =>
    [t.date, `"${t.description}"`, t.category, t.type, t.amount.toFixed(2)].join(',')
  );
  return [headers.join(','), ...rows].join('\n');
}

export function downloadCSV(transactions: Transaction[], filename = 'transactions.csv'): void {
  const csv = exportToCSV(transactions);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
  URL.revokeObjectURL(link.href);
}

export function exportToJSON(transactions: Transaction[]): string {
  return JSON.stringify(transactions, null, 2);
}

export function downloadJSON(transactions: Transaction[], filename = 'transactions.json'): void {
  const json = exportToJSON(transactions);
  const blob = new Blob([json], { type: 'application/json;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
  URL.revokeObjectURL(link.href);
}

export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ');
}
