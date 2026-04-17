export default function ({ currentFilter, setStatusFilter, t }) {
  const STATUS_OPTIONS = [
    "ALL",
    "PENDING_PAYMENT",
    "PAID",
    "PROCESSING",
    "DISPATCHED",
    "SHIPPED",
    "CANCELED",
    "RETURNED",
  ];

  return (
    <div className="flex flex-wrap gap-2 mb-6">
      {STATUS_OPTIONS.map((status) => (
        <button
          key={status}
          onClick={() => setStatusFilter(status)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors border ${
            currentFilter === status
              ? "bg-orange-500 text-white border-orange-500"
              : "bg-white text-gray-700 border-gray-300 hover:border-orange-500 hover:text-orange-500"
          }`}
        >
          {t(`manageOrder.status.${status}`)}
        </button>
      ))}
    </div>
  );
}
