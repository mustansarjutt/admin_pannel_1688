import { ArrowUpRight, ArrowDownRight } from "lucide-react";

export default function StatCard({
  title,
  value,
  icon: Icon,
  trend,
  isPositive,
}) {
  return (
    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500 mb-1">{title}</p>
          <h3 className="text-2xl font-extrabold text-gray-900">{value}</h3>
        </div>
        <div className="h-12 w-12 rounded-full bg-orange-50 flex items-center justify-center text-orange-500">
          <Icon className="h-6 w-6" />
        </div>
      </div>
      {trend && (
        <div className="mt-4 flex items-center text-sm">
          {isPositive ? (
            <span className="flex items-center font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded-md">
              <ArrowUpRight className="h-4 w-4 mr-1" />
              {trend}
            </span>
          ) : (
            <span className="flex items-center font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded-md">
              <ArrowDownRight className="h-4 w-4 mr-1" />
              {trend}
            </span>
          )}
          <span className="text-gray-400 ml-2 font-medium">vs last month</span>
        </div>
      )}
    </div>
  );
}
