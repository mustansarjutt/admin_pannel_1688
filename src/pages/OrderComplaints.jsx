import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import CustomLoader from "../components/common/CustomLoader";
import GenericError from "../components/common/GenericError";
import { getAllComplaints } from "../api/complaints/getAllComplaints";
import ComplaintPagination from "../components/complaint/ComplaintPagination";
import ComplaintCard from "../components/complaint/ComplaintsCard";
import NoComplaints from "../components/complaint/NoComplaint";
import SolveComplaintModal from "../components/complaint/SolveComplaintModal";
import { markAsSolved } from "../api/complaints/markAsSolved";
import { toast } from "react-hot-toast";

export default function OrderComplaints() {
  const { t } = useTranslation();

  const [complaints, setComplaints] = useState([]);
  const [meta, setMeta] = useState(null);

  const [isPageLoading, setIsPageLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [statusFilter, setStatusFilter] = useState("ALL");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingComplaintId, setEditingComplaintId] = useState(null);

  const fetchComplaints = async () => {
    setIsPageLoading(true);

    const statusParam = statusFilter === "ALL" ? undefined : statusFilter;
    const { success, data } = await getAllComplaints(page, limit, statusParam);

    setIsPageLoading(false);

    if (success) {
      setComplaints(data.data);
      setMeta(data.meta);
    } else {
      setIsError(true);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, [page, limit, statusFilter]);

  const handleFilterChange = (newStatus) => {
    setStatusFilter(newStatus);
    setPage(1);
  };

  const handleClickMarkAsSolve = async (id) => {
    setIsModalOpen(true);
    setEditingComplaintId(id);
  };

  const handleMarkAsSolved = async (adminComment) => {
    const { message, success } = await markAsSolved(editingComplaintId, { adminComment });

    if (success) {
      toast.success(message);
      await fetchComplaints();
    } else {
      toast.error(message);
    }
  }

  if (isPageLoading) return <CustomLoader />;
  if (isError) return <GenericError />;

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-6 lg:p-8">
      <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            {t("complaint.title")}
          </h1>
          <p className="text-gray-500 mt-1">
            {meta?.total || 0} {t("complaint.totalComplaints")}
          </p>
        </div>
        <div className="flex items-center p-1 bg-white border border-gray-200 rounded-lg shadow-sm">
          {["ALL", "PENDING", "SOLVED"].map((status) => (
            <button
              key={status}
              onClick={() => handleFilterChange(status)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                statusFilter === status
                  ? "bg-orange-500 text-white shadow"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`}
            >
              {t(`complaint.filter${status}`)}
            </button>
          ))}
        </div>
      </div>
      {complaints.length === 0 ? (
        <NoComplaints />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {complaints.map((complaint) => (
            <ComplaintCard
              key={complaint.id}
              complaint={complaint}
              onCickMarkAsSolve={handleClickMarkAsSolve}
            />
          ))}
        </div>
      )}
      {meta && meta.totalPages > 0 && (
        <ComplaintPagination
          meta={meta}
          page={page}
          setPage={setPage}
          limit={limit}
          setLimit={setLimit}
        />
      )}
      <SolveComplaintModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingComplaintId(null);
        }}
        onConfirm={handleMarkAsSolved}
      />
    </div>
  );
}