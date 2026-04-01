import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function RecentOrders() {
  const { t } = useTranslation();

  // Mock data - replace with actual API call
  const recentOrders = [
    {
      id: "#ORD-001",
      customer: "John Doe",
      date: "Oct 24, 2023",
      total: "$120.00",
      status: "Processing",
    },
    {
      id: "#ORD-002",
      customer: "Sarah Smith",
      date: "Oct 24, 2023",
      total: "$450.50",
      status: "Shipped",
    },
    {
      id: "#ORD-003",
      customer: "Mike Johnson",
      date: "Oct 23, 2023",
      total: "$89.99",
      status: "Pending",
    },
    {
      id: "#ORD-004",
      customer: "Emma Wilson",
      date: "Oct 23, 2023",
      total: "$210.00",
      status: "Delivered",
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "Delivered":
        return "bg-green-100 text-green-700";
      case "Shipped":
        return "bg-blue-100 text-blue-700";
      case "Processing":
        return "bg-orange-100 text-orange-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="p-6 border-b border-gray-100 flex items-center justify-between">
        <h2 className="text-lg font-bold text-gray-800">
          {t("admin.recentOrders", "Recent Orders")}
        </h2>
        <Link
          to="/admin/orders"
          className="text-sm font-bold text-orange-600 hover:text-orange-700"
        >
          {t("admin.viewAll", "View All")} →
        </Link>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
              <th className="p-4 font-semibold">
                {t("admin.orderId", "Order ID")}
              </th>
              <th className="p-4 font-semibold">
                {t("admin.customer", "Customer")}
              </th>
              <th className="p-4 font-semibold">{t("admin.date", "Date")}</th>
              <th className="p-4 font-semibold">{t("admin.total", "Total")}</th>
              <th className="p-4 font-semibold">
                {t("admin.status", "Status")}
              </th>
            </tr>
          </thead>
          <tbody className="text-sm divide-y divide-gray-100">
            {recentOrders.map((order) => (
              <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                <td className="p-4 font-bold text-gray-900">{order.id}</td>
                <td className="p-4 font-medium text-gray-700">
                  {order.customer}
                </td>
                <td className="p-4 text-gray-500">{order.date}</td>
                <td className="p-4 font-bold text-gray-900">{order.total}</td>
                <td className="p-4">
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-bold ${getStatusColor(order.status)}`}
                  >
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
