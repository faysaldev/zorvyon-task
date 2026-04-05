'use client';

import { useApp } from '../providers/AppProvider';
import {
  formatCurrency,
  getHighestSpendingCategory,
  getMonthlyChange,
  getAverageTransaction,
  getTotalIncome,
  getTotalExpenses,
  getMonthlyData,
} from '../../lib/utils';
import { CATEGORIES } from '../../lib/constants';
import Card from '../ui/Card';

export default function InsightsPanel() {
  const { state } = useApp();
  const { transactions } = state;

  const highestCategory = getHighestSpendingCategory(transactions);
  const monthlyChange = getMonthlyChange(transactions);
  const avgTransaction = getAverageTransaction(transactions);
  const totalIncome = getTotalIncome(transactions);
  const totalExpenses = getTotalExpenses(transactions);
  const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpenses) / totalIncome) * 100 : 0;
  const monthlyData = getMonthlyData(transactions);

  // Top income source
  const incomeByCategory = new Map<string, number>();
  transactions
    .filter((t) => t.type === 'income')
    .forEach((t) => {
      incomeByCategory.set(t.category, (incomeByCategory.get(t.category) || 0) + t.amount);
    });
  const topIncomeSource = Array.from(incomeByCategory.entries()).sort((a, b) => b[1] - a[1])[0];

  // Transaction count by type
  const incomeCount = transactions.filter((t) => t.type === 'income').length;
  const expenseCount = transactions.filter((t) => t.type === 'expense').length;

  // Best month
  const bestMonth = monthlyData.length > 0
    ? monthlyData.reduce((best, m) => (m.income - m.expense > best.income - best.expense ? m : best))
    : null;

  const insights = [
    {
      id: 'highest-spending',
      title: 'Highest Spending',
      value: highestCategory ? highestCategory.name : 'N/A',
      subtitle: highestCategory ? formatCurrency(highestCategory.amount) : '',
      icon: highestCategory
        ? (CATEGORIES as Record<string, { color: string; emoji: string }>)[highestCategory.name]?.emoji || '📊'
        : '📊',
      gradient: 'from-rose-500/20 to-pink-500/10',
      border: 'border-rose-500/20',
      accent: 'text-rose-400',
    },
    {
      id: 'monthly-change',
      title: 'Monthly Expense Change',
      value: `${monthlyChange >= 0 ? '+' : ''}${monthlyChange.toFixed(1)}%`,
      subtitle: monthlyChange < 0 ? 'Spending decreased' : 'Spending increased',
      icon: monthlyChange < 0 ? '📉' : '📈',
      gradient: monthlyChange < 0 ? 'from-emerald-500/20 to-green-500/10' : 'from-amber-500/20 to-orange-500/10',
      border: monthlyChange < 0 ? 'border-emerald-500/20' : 'border-amber-500/20',
      accent: monthlyChange < 0 ? 'text-emerald-400' : 'text-amber-400',
    },
    {
      id: 'avg-transaction',
      title: 'Average Transaction',
      value: formatCurrency(avgTransaction),
      subtitle: `${transactions.length} total transactions`,
      icon: '💳',
      gradient: 'from-violet-500/20 to-purple-500/10',
      border: 'border-violet-500/20',
      accent: 'text-violet-400',
    },
    {
      id: 'top-income',
      title: 'Top Income Source',
      value: topIncomeSource ? topIncomeSource[0] : 'N/A',
      subtitle: topIncomeSource ? formatCurrency(topIncomeSource[1]) : '',
      icon: topIncomeSource
        ? (CATEGORIES as Record<string, { color: string; emoji: string }>)[topIncomeSource[0]]?.emoji || '💰'
        : '💰',
      gradient: 'from-emerald-500/20 to-cyan-500/10',
      border: 'border-emerald-500/20',
      accent: 'text-emerald-400',
    },
    {
      id: 'savings-rate',
      title: 'Savings Rate',
      value: `${savingsRate.toFixed(1)}%`,
      subtitle: savingsRate > 20 ? 'Excellent savings!' : savingsRate > 10 ? 'Good progress' : 'Room to improve',
      icon: '🐷',
      gradient: savingsRate > 20 ? 'from-emerald-500/20 to-green-500/10' : 'from-amber-500/20 to-yellow-500/10',
      border: savingsRate > 20 ? 'border-emerald-500/20' : 'border-amber-500/20',
      accent: savingsRate > 20 ? 'text-emerald-400' : 'text-amber-400',
    },
    {
      id: 'best-month',
      title: 'Best Savings Month',
      value: bestMonth ? bestMonth.month : 'N/A',
      subtitle: bestMonth ? `Saved ${formatCurrency(bestMonth.income - bestMonth.expense)}` : '',
      icon: '🏆',
      gradient: 'from-amber-500/20 to-yellow-500/10',
      border: 'border-amber-500/20',
      accent: 'text-amber-400',
    },
  ];

  return (
    <div className="space-y-6 animate-slide-up">
      <div>
        <h2 className="text-lg font-semibold text-[var(--text-primary)]">Financial Insights</h2>
        <p className="text-sm text-[var(--text-muted)]">Key observations from your financial data</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {insights.map((insight, index) => (
          <Card key={insight.id} hover padding="md" className="group">
            <div style={{ animationDelay: `${index * 60}ms` }}>
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${insight.gradient} border ${insight.border} flex items-center justify-center text-xl shrink-0`}>
                  {insight.icon}
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-[var(--text-muted)] font-medium">{insight.title}</p>
                  <p className={`text-xl font-bold ${insight.accent} mt-0.5 truncate`}>{insight.value}</p>
                  {insight.subtitle && (
                    <p className="text-xs text-[var(--text-muted)] mt-1">{insight.subtitle}</p>
                  )}
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Summary Bar */}
      <Card padding="md" className="mt-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <span className="text-sm text-[var(--text-secondary)]">{incomeCount} income</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-rose-500" />
              <span className="text-sm text-[var(--text-secondary)]">{expenseCount} expense</span>
            </div>
            <span className="text-sm text-[var(--text-muted)]">|</span>
            <span className="text-sm text-[var(--text-secondary)]">{transactions.length} total</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-sm text-[var(--text-muted)]">Net:</span>
            <span className={`text-sm font-bold ${totalIncome - totalExpenses >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
              {formatCurrency(totalIncome - totalExpenses)}
            </span>
          </div>
        </div>
      </Card>
    </div>
  );
}
