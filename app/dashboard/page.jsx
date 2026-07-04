import DashboardLayout from "@/components/dashboard/DashboardLayout";
import DashboardStats from "@/components/dashboard/DashboardStats";
import QuickActions from "@/components/dashboard/QuickActions";
import RevenueChart from "@/components/dashboard/RevenueChart";
import RecentOrders from "@/components/dashboard/RecentOrders";
import RecentActivity from "@/components/dashboard/RecentActivity";

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <div className="space-y-8">

        <div>
          <h1 className="text-3xl font-bold">
            Welcome back 
          </h1>

          <p className="text-gray-500 mt-2">
            Here's what's happening with your account today.
          </p>
        </div>

        <DashboardStats />

        <QuickActions />

        <div className="grid lg:grid-cols-3 gap-8">

          <div className="lg:col-span-2">
            <RevenueChart />
          </div>

          <RecentActivity />

        </div>

        <RecentOrders />

      </div>
    </DashboardLayout>
  );
}