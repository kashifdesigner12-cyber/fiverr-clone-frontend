import DashboardLayout from "@/components/dashboard/DashboardLayout";
import EarningsStats from "@/components/dashboard/EarningsStats";
import EarningsChart from "@/components/dashboard/EarningsChart";
import TransactionsTable from "@/components/dashboard/TransactionsTable";

export default function EarningsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <span className="inline-flex items-center rounded-full bg-green-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-green-700">
              Financial Overview
            </span>

            <h1 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">
              Earnings Dashboard
            </h1>

            <p className="mt-2 max-w-2xl text-sm text-gray-500 md:text-base">
              Monitor your revenue, review recent transactions, and manage
              withdrawals from one place.
            </p>
          </div>

          <button className="inline-flex items-center justify-center rounded-xl bg-green-600 px-6 py-3 font-semibold text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-green-700 hover:shadow-xl">
            Withdraw Balance
          </button>
        </div>

        {/* Stats */}
        <EarningsStats />

        {/* Chart */}
        <EarningsChart />

        {/* Transactions */}
        <TransactionsTable />
      </div>
    </DashboardLayout>
  );
}