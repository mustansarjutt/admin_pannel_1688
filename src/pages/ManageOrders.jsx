import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Package,
  Truck,
  CheckCircle,
  Clock,
  MapPin,
  User,
  Phone,
} from "lucide-react";
import CustomLoader from "../components/common/CustomLoader";
import GenericError from "../components/common/GenericError";
import Pagination from "../components/common/Pagination";
import OrderCard from "../components/order-management/OrderCard";
import StatusFilter from "../components/order-management/StatusFilter";
import { getAllOrders } from "../api/orders/getAllOrders";
import { dispatchOrder } from "../api/orders/dispatchOrder";
import { markAsShipped } from "../api/orders/markAsShipped";
import { startProcessing } from "../api/orders/startProcessing";
import { toast } from "react-hot-toast";
import NoOrders from "../components/order-management/NoOrders";

// const STATUS_OPTIONS = [
//   "ALL",
//   "PENDING_PAYMENT",
//   "PAID",
//   "PROCESSING",
//   "DISPATCHED",
//   "SHIPPED",
//   "CANCELED",
//   "RETURNED",
// ];


export default function ManageOrders() {
  const { t, i18n } = useTranslation();

  const [orders, setOrders] = useState([]);
  const [meta, setMeta] = useState(null);

  const [isPageLoading, setIsPageLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  const [statusFilter, setStatusFilter] = useState("ALL");

  const fetchAllOrders = async () => {
    setIsPageLoading(true);

    const statusParam = statusFilter === "ALL" ? undefined : statusFilter;
    const { success, data } = await getAllOrders(
      page,
      limit,
      statusParam
    );
    setIsPageLoading(false);

    if (success) {
      setOrders(data.data);
      setMeta(data.meta);
    } else {
      setIsError(true);
    }
  };

  useEffect(() => {
    fetchAllOrders();
  }, [page, limit, statusFilter]);

  const handleUpdateStatus = async (orderId, newStatus) => {
    let apiFun = null;
    if (newStatus === "PROCESSING") {
      apiFun = startProcessing;
    } else if (newStatus === "DISPATCHED") {
      apiFun = dispatchOrder;
    } else if (newStatus === "SHIPPED") {
      apiFun = markAsShipped;
    }

    const { message, success } = await apiFun(orderId);

    if (success) {
      toast.success(message);
      await fetchAllOrders();
    } else {
      toast.error(message);
    }
  };

  if (isPageLoading) return <CustomLoader />;
  if (isError) return <GenericError />;

  return (
    <div className="container mx-auto px-4 py-6 max-w-6xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          {t("manageOrder.title")}
        </h1>
        <p className="text-gray-600 text-sm">{t("manageOrder.subtitle")}</p>
      </div>
      <StatusFilter
        currentFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        t={t}
      />
      <div className="space-y-4 mb-6">
        {orders.length === 0 ? (
          <NoOrders />
        ) : (
          orders.map((order) => (
            <OrderCard
              key={order.id}
              order={order}
              onUpdateStatus={handleUpdateStatus}
              t={t}
              i18n={i18n}
            />
          ))
        )}
      </div>
      {meta && meta.totalPage > 1 && (
        <Pagination
          meta={meta}
          page={page}
          setPage={setPage}
          limit={limit}
          setLimit={setLimit}
        />
      )}
    </div>
  );
}