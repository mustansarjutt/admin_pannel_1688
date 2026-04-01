import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Plus, Search } from "lucide-react";
import CategoryTable from "../components/category/CategoryTable";
import CategoryModal from "../components/category/CategoryModal";
import { createCategory } from "../api/categories/createCategory";
import { toast } from "react-hot-toast";


export default function ManageCategories() {
  const { t } = useTranslation();
  const [searchTerm, setSearchTerm] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [refreshSignal, setRefreshSignal] = useState(false);

  const handleCreateCategory = async (createFormData, setIsModalLoading, setModalFormData) => {
    const { id: _id, ...payload } = createFormData;
    setIsModalLoading(true);
    const { success, message } = await createCategory(payload);
    setIsModalLoading(false);

    if (success) {
      toast.success(message);
      setModalFormData({
        id: "",
        nameEn: "",
        nameAr: "",
        descriptionEn: "",
        descriptionAr: "",
      });
      setIsModalOpen(false);
      setRefreshSignal((prev) => !prev);
    } else {
      toast.error(message);
    }
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8 font-sans bg-gray-50/50 min-h-screen">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">
            {t("manageCategories.categories", "Manage Categories")}
          </h1>
          <p className="text-sm font-medium text-gray-500 mt-1">
            {t(
              "manageCategories.categoriesSubtitle",
              "Create, edit, and organize your product categories.",
            )}
          </p>
        </div>
        <button
          onClick={() => {
            setIsModalOpen(true);
          }}
          className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-4 py-2.5 rounded-xl font-bold transition-all shadow-sm focus:ring-4 focus:ring-orange-500/20 w-full sm:w-auto justify-center"
        >
          <Plus className="h-5 w-5" />
          {t("manageCategories.addCategory", "Add Category")}
        </button>
      </div>
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-gray-100 flex items-center justify-center">
          <div className="relative w-full max-w-md group">
            <div className="absolute inset-y-0 inset-s-0 pl-3.5 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-gray-400 group-focus-within:text-orange-500 transition-colors" />
            </div>
            <input
              type="text"
              placeholder={t(
                "manageCategories.searchCategories",
                "Search by name or slug...",
              )}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl text-sm font-medium bg-gray-50 placeholder-gray-400 focus:outline-none focus:bg-white focus:border-orange-400 focus:ring-4 focus:ring-orange-500/20 transition-all"
            />
          </div>
        </div>
        <CategoryTable
          searchTerm={searchTerm}
          refreshSignal={refreshSignal}
        />
      </div>
      <CategoryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleCreateCategory}
        category={null}
      />
    </div>
  );
}