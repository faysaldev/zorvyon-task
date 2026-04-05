'use client';

import { useApp } from '../providers/AppProvider';
import { formatCurrency, getTotalIncome, getTotalExpenses } from '../../lib/utils';
import Card from '../ui/Card';

export default function SummaryCards() {
  const { state } = useApp();
  const { transactions } = state;

  const totalIncome = getTotalIncome(transactions);
  const totalExpenses = getTotalExpenses(transactions);
  const totalBalance = totalIncome - totalExpenses;
  const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpenses) / totalIncome) * 100 : 0;

  const cards = [
    {
      id: 'total-balance',
      label: 'Total Balance',
      value: formatCurrency(totalBalance),
      change: '+12.5%',
      positive: true,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="5" width="20" height="14" rx="2" />
          <line x1="2" y1="10" x2="22" y2="10" />
        </svg>
      ),
      gradient: 'from-violet-500 to-purple-600',
      shadow: 'shadow-violet-500/20',
      iconBg: 'bg-violet-500/15',
      iconColor: 'text-violet-400',
    },
    {
      id: 'total-income',
      label: 'Total Income',
      value: formatCurrency(totalIncome),
      change: '+8.2%',
      positive: true,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
          <polyline points="17 6 23 6 23 12" />
        </svg>
      ),
      gradient: 'from-emerald-500 to-green-600',
      shadow: 'shadow-emerald-500/20',
      iconBg: 'bg-emerald-500/15',
      iconColor: 'text-emerald-400',
    },
    {
      id: 'total-expenses',
      label: 'Total Expenses',
      value: formatCurrency(totalExpenses),
      change: '-3.1%',
      positive: false,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="23 18 13.5 8.5 8.5 13.5 1 6" />
          <polyline points="17 18 23 18 23 12" />
        </svg>
      ),
      gradient: 'from-rose-500 to-pink-600',
      shadow: 'shadow-rose-500/20',
      iconBg: 'bg-rose-500/15',
      iconColor: 'text-rose-400',
    },
    {
      id: 'savings-rate',
      label: 'Savings Rate',
      value: `${savingsRate.toFixed(1)}%`,
      change: '+2.4%',
      positive: true,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 5c-1.5 0-2.8 1.4-3 2-3.5-1.5-11-.3-11 5 0 1.8 0 3 2 4.5V20h4v-2h3v2h4v-4c1-.5 1.7-1 2-2h2v-4h-2c0-1-.5-1.5-1-2z" />
          <path d="M2 9v1c0 1.1.9 2 2 2h1" />
          <path d="M16 11h.01" />
        </svg>
      ),
      gradient: 'from-amber-500 to-orange-600',
      shadow: 'shadow-amber-500/20',
      iconBg: 'bg-amber-500/15',
      iconColor: 'text-amber-400',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-5">
      {cards.map((card, index) => (
        <Card key={card.id} hover className="animate-slide-up group" padding="md">
          <div style={{ animationDelay: `${index * 80}ms` }}>
            <div className="flex items-start justify-between mb-4">
              <div className={`p-2.5 rounded-xl ${card.iconBg}`}>
                <span className={card.iconColor}>{card.icon}</span>
              </div>
              <span
                className={`inline-flex items-center px-2 py-0.5 rounded-lg text-xs font-semibold ${
                  card.positive
                    ? 'bg-emerald-500/15 text-emerald-400'
                    : 'bg-rose-500/15 text-rose-400'
                }`}
              >
                {card.change}
              </span>
            </div>
            <p className="text-sm text-slate-500 font-medium mb-1">{card.label}</p>
            <p className="text-2xl lg:text-3xl font-bold text-[var(--text-primary)] tracking-tight">
              {card.value}
            </p>
          </div>
        </Card>
      ))}
    </div>
  );
}
