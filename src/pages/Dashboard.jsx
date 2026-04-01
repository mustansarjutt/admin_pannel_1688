import { useTranslation } from "react-i18next";
import { DollarSign, ShoppingBag, Users, AlertCircle } from "lucide-react";
import StatCard from "../components/dashboard/StatCard";
import QuickActions from "../components/dashboard/QuickActions";
import RecentOrders from "../components/dashboard/RecentOrders";

export default function Dashboard() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-gray-50/50 p-4 sm:p-6 lg:p-8 font-sans">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">
          {t("admin.dashboardTitle", "Dashboard Overview")}
        </h1>
        <p className="text-sm font-medium text-gray-500 mt-1">
          {t(
            "admin.dashboardSubtitle",
            "Welcome back! Here is what's happening with your store today.",
          )}
        </p>
      </div>

      {/* Top Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
        <StatCard
          title={t("admin.totalRevenue", "Total Revenue")}
          value="$24,560.00"
          icon={DollarSign}
          trend="12.5%"
          isPositive={true}
        />
        <StatCard
          title={t("admin.totalOrders", "Total Orders")}
          value="1,245"
          icon={ShoppingBag}
          trend="5.2%"
          isPositive={true}
        />
        <StatCard
          title={t("admin.activeUsers", "Active Customers")}
          value="8,430"
          icon={Users}
          trend="1.1%"
          isPositive={false}
        />
        <StatCard
          title={t("admin.openComplaints", "Open Complaints")}
          value="12"
          icon={AlertCircle}
          trend="4.0%"
          isPositive={false}
        />
      </div>

      {/* Bottom Row: Quick Actions & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Col: Main tables taking up more space */}
        <div className="lg:col-span-2 space-y-6">
          <RecentOrders />
        </div>

        {/* Right Col: Quick Links */}
        <div className="lg:col-span-1 space-y-6">
          <QuickActions />
        </div>
      </div>
    </div>
  );
}
