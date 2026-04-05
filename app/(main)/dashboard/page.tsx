import SummaryCards from '../../components/dashboard/SummaryCards';
import BalanceTrend from '../../components/dashboard/BalanceTrend';
import SpendingBreakdown from '../../components/dashboard/SpendingBreakdown';
import IncomeVsExpense from '../../components/dashboard/IncomeVsExpense';

export default function DashboardPage() {
  return (
    <div className="space-y-6 lg:space-y-8">
      <SummaryCards />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-6">
        <div className="lg:col-span-2">
          <BalanceTrend />
        </div>
        <div>
          <SpendingBreakdown />
        </div>
      </div>

      <IncomeVsExpense />
    </div>
  );
}
