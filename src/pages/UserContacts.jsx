import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import CustomLoader from "../components/common/CustomLoader";
import GenericError from "../components/common/GenericError";
import { getAllContacts } from "../api/contacts/getAllContacts";
import Pagination from "../components/common/Pagination";
import ContactCard from "../components/contact/ContactCard";
import NoContact from "../components/contact/NoContact";
import ContactRespondedModal from "../components/contact/ContactRespondedModal";
import { markAsResponded } from "../api/contacts/markAsResponded";
import { toast } from "react-hot-toast";

export default function UserContacts() {
  const { t } = useTranslation();

  const [isPageLoading, setIsPageLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  const [userContacts, setUserContacts] = useState([]);
  const [meta, setMeta] = useState(null);

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [statusFilter, setStatusFilter] = useState("ALL");

  const [respondingContactId, setRespondingContactId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchUserContacts = async () => {
    setIsPageLoading(true);

    const statusParam = statusFilter === "ALL" ? undefined : statusFilter;
    const { success, data } = await getAllContacts(page, limit, statusParam);

    setIsPageLoading(false);

    if (success) {
      setUserContacts(data.data);
      setMeta(data.meta);
    } else {
      setIsError(true);
    }
  };

  useEffect(() => {
    fetchUserContacts();
  }, [page, limit, statusFilter]);

  const handleFilterChange = (newStatus) => {
    setStatusFilter(newStatus);
    setPage(1);
  };

  const handleMarkAsRespondContactClick = (id) => {
    setRespondingContactId(id);
    setIsModalOpen(true);
  };

  const handleMarkAsResponded = async (adminComment) => {
    const { message, success } = await markAsResponded(respondingContactId, {
      adminComment,
    });

    if (success) {
      toast.success(message);
      await fetchUserContacts();
    } else {
      toast.error(message);
    }
  };

  if (isPageLoading) return <CustomLoader />;
  if (isError) return <GenericError />;

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-6 lg:p-8">
      <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            {t("contact.title")}
          </h1>
          <p className="text-gray-500 mt-1">
            {meta?.total || 0} {t("contact.totalContacts")}
          </p>
        </div>
        <div className="flex items-center p-1 bg-white border border-gray-200 rounded-lg shadow-sm">
          {["ALL", "NOT_RESPONDED", "RESPONDED"].map((status) => (
            <button
              key={status}
              onClick={() => handleFilterChange(status)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                statusFilter === status
                  ? "bg-orange-500 text-white shadow"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`}
            >
              {t(`contact.filter${status}`)}
            </button>
          ))}
        </div>
      </div>
      {userContacts.length === 0 ? (
        <NoContact />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {userContacts.map((contact) => (
            <ContactCard
              key={contact.id}
              contact={contact}
              onRespondButtonClick={handleMarkAsRespondContactClick}
            />
          ))}
        </div>
      )}
      {meta && meta.totalPages > 0 && (
        <Pagination
          meta={meta}
          page={page}
          setPage={setPage}
          limit={limit}
          setLimit={setLimit}
        />
      )}
      <ContactRespondedModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setRespondingContactId(null);
        }}
        onConfirm={handleMarkAsResponded}
      />
    </div>
  );
}