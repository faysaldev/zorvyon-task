'use client';

import { useApp } from '../providers/AppProvider';
import { getCategoryData, formatCurrency } from '../../lib/utils';
import { CATEGORIES } from '../../lib/constants';
import Card from '../ui/Card';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

export default function SpendingBreakdown() {
  const { state } = useApp();
  const categoryData = getCategoryData(state.transactions);
  const totalExpenses = categoryData.reduce((sum, d) => sum + d.value, 0);

  const CustomTooltip = ({ active, payload }: { active?: boolean; payload?: Array<{ name: string; value: number }> }) => {
    if (active && payload && payload.length) {
      const percentage = totalExpenses > 0 ? ((payload[0].value / totalExpenses) * 100).toFixed(1) : '0';
      return (
        <div className="glass-card rounded-xl border border-white/[0.08] px-4 py-3 shadow-xl">
          <p className="text-xs text-slate-400 mb-1">{payload[0].name}</p>
          <p className="text-sm font-bold text-white">{formatCurrency(payload[0].value)}</p>
          <p className="text-xs text-slate-500">{percentage}%</p>
        </div>
      );
    }
    return null;
  };

  return (
    <Card className="animate-slide-up" padding="lg">
      <div className="mb-6">
        <h3 className="text-base font-semibold text-[var(--text-primary)]">Spending Breakdown</h3>
        <p className="text-sm text-slate-500 mt-0.5">By category</p>
      </div>

      {categoryData.length > 0 ? (
        <div className="flex flex-col items-center gap-6">
          <div className="h-[200px] w-full max-w-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={90}
                  paddingAngle={3}
                  dataKey="value"
                  stroke="none"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Legend */}
          <div className="w-full space-y-2.5">
            {categoryData.slice(0, 5).map((cat) => {
              const percentage = totalExpenses > 0 ? ((cat.value / totalExpenses) * 100).toFixed(1) : '0';
              const emoji = (CATEGORIES as Record<string, { color: string; emoji: string }>)[cat.name]?.emoji || '📌';
              return (
                <div key={cat.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="text-sm">{emoji}</span>
                    <span className="text-sm text-slate-400 truncate">{cat.name}</span>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-sm font-semibold text-[var(--text-primary)]">{formatCurrency(cat.value)}</span>
                    <span className="text-xs text-slate-500 w-12 text-right">{percentage}%</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-center h-[300px] text-slate-500 text-sm">No expense data</div>
      )}
    </Card>
  );
}
