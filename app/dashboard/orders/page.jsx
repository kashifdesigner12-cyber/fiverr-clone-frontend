import DashboardLayout from "@/components/dashboard/DashboardLayout";
import OrdersFilter from "@/components/dashboard/OrdersFilter";
import OrdersTable from "@/components/dashboard/OrdersTable";

export default function OrdersPage() {
  return (
    <DashboardLayout>

      <div className="space-y-8">

        <div className="flex items-center justify-between">

          <div>

            <h1 className="text-3xl font-bold">
              Orders
            </h1>

            <p className="text-gray-500 mt-2">
              Manage all your customer orders.
            </p>

          </div>

        </div>

        <OrdersFilter />

        <OrdersTable />

      </div>

    </DashboardLayout>
  );
}