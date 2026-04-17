import { Package, Truck, Clock, CheckCircle, User, Phone, MapPin } from "lucide-react";

export default function OrderCard({ order, onUpdateStatus, t, i18n }) {
  const isAr = i18n.language === "ar" || i18n.language === "AR";

  const renderActionButtons = () => {
    if (order.status === "PENDING_PAYMENT" || order.status === "PAID") {
      return (
        <button
          onClick={() => onUpdateStatus(order.id, "PROCESSING")}
          className="flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
        >
          <Clock size={16} />
          {t("manageOrder.actions.markProcessing")}
        </button>
      );
    }
    if (order.status === "PROCESSING") {
      return (
        <button
          onClick={() => onUpdateStatus(order.id, "DISPATCHED")}
          className="flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
        >
          <Package size={16} />
          {t("manageOrder.actions.markDispatched")}
        </button>
      );
    }
    if (order.status === "DISPATCHED") {
      return (
        <button
          onClick={() => onUpdateStatus(order.id, "SHIPPED")}
          className="flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
        >
          <Truck size={16} />
          {t("manageOrder.actions.markShipped")}
        </button>
      );
    }
    return null;
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 md:p-6 mb-4 flex flex-col gap-4">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 border-b border-gray-100 pb-4">
        <div>
          <h3 className="text-lg font-bold text-gray-900">
            {order.orderNumber}
          </h3>
          <p className="text-sm text-gray-500">
            {new Date(order.createdAt).toLocaleDateString()}
          </p>
        </div>
        <div className="px-3 py-1 rounded-full text-sm font-semibold bg-orange-50 text-orange-600 border border-orange-200 flex items-center gap-2">
          <CheckCircle size={14} />
          {t(`manageOrder.status.${order.status}`)}
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <h4 className="text-sm font-semibold text-gray-700 flex items-center gap-2">
            <User size={16} className="text-orange-500" />
            {t("manageOrder.customerInfo")}
          </h4>
          <p className="text-sm text-gray-600">
            {order.user.firstName} {order.user.lastName} <br />
            {order.user.email}
          </p>
          <p className="text-sm text-gray-600 flex items-center gap-2">
            <Phone size={14} className="text-gray-400" />
            {order.contactNumber}
          </p>
        </div>
        <div className="space-y-2">
          <h4 className="text-sm font-semibold text-gray-700 flex items-center gap-2">
            <MapPin size={16} className="text-orange-500" />
            {t("manageOrder.shippingAddress")}
          </h4>
          <p className="text-sm text-gray-600">
            {order.shippingAddress.city}, {order.shippingAddress.state} <br />
            {order.shippingAddress.country} - {order.shippingAddress.postalCode}
          </p>
        </div>
      </div>
      <div className="bg-gray-50 rounded-lg p-4 mt-2">
        <h4 className="text-sm font-semibold text-gray-700 mb-3">
          {t("manageOrder.items")}
        </h4>
        <div className="space-y-3">
          {order.items.map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-center text-sm"
            >
              <div className="flex items-center gap-2">
                <span className="font-medium text-gray-900">
                  {item.quantity}x
                </span>
                <span className="text-gray-600">
                  {isAr ? item.nameArAtPurchase : item.nameEnAtPurchase}
                </span>
              </div>
              <span className="font-semibold text-gray-900">
                {t("manageOrder.currencySymbol")} {item.priceAtPurchase}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-4 pt-3 border-t border-gray-200 flex justify-between items-center">
          <span className="font-bold text-gray-900">
            {t("manageOrder.totalAmount")}
          </span>
          <span className="font-bold text-orange-500 text-lg">
            {t("manageOrder.currencySymbol")} {order.totalAmount}
          </span>
        </div>
      </div>
      <div className="flex justify-end mt-2">{renderActionButtons()}</div>
    </div>
  );
};