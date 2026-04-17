import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  ShoppingBag,
  Users,
  AlertCircle,
  Package,
  Layers,
  Settings,
} from "lucide-react";

export default function QuickActions() {
  const { t } = useTranslation();

  const actions = [
    {
      name: t("admin.manageOrders", "Manage Orders"),
      icon: ShoppingBag,
      link: "/manage-orders",
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      name: t("admin.manageProducts", "Manage Products"),
      icon: Package,
      link: "/products",
      color: "text-orange-600",
      bg: "bg-orange-50",
    },
    {
      name: t("admin.manageCategories", "Manage Categories"),
      icon: Layers,
      link: "/categories",
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
    {
      name: t("admin.manageUsers", "Manage Users"),
      icon: Users,
      link: "/users",
      color: "text-emerald-600",
      bg: "bg-emerald-50",
    },
    {
      name: t("admin.manageComplaints", "Manage Complaints"),
      icon: AlertCircle,
      link: "/complaints",
      color: "text-red-600",
      bg: "bg-red-50",
    },
    {
      name: t("admin.storeSettings", "Store Settings"),
      icon: Settings,
      link: "/settings",
      color: "text-gray-600",
      bg: "bg-gray-50",
    },
  ];

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
      <h2 className="text-lg font-bold text-gray-800 mb-4">
        {t("admin.quickActions", "Quick Management")}
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {actions.map((action, index) => {
          const Icon = action.icon;
          return (
            <Link
              key={index}
              to={action.link}
              className="group flex flex-col items-center justify-center p-4 rounded-xl border border-gray-100 hover:border-orange-200 hover:shadow-md transition-all focus:outline-none focus:ring-4 focus:ring-orange-500/20"
            >
              <div
                className={`h-12 w-12 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform ${action.bg} ${action.color}`}
              >
                <Icon className="h-6 w-6" />
              </div>
              <span className="text-sm font-semibold text-gray-700 text-center group-hover:text-orange-600 transition-colors">
                {action.name}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
