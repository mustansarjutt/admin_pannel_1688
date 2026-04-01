import { useTranslation } from "react-i18next";
import { Edit, Power, PowerOff } from "lucide-react";
import { useState, useEffect } from "react";
import { getAllCategories } from "../../api/categories/getAllCategories";
import { toast } from "react-hot-toast";
import CustomLoader from "../common/CustomLoader";
import GenericError from "../common/GenericError";
import { useDebounce } from "../../hooks/useDebounce";
import CategoryModal from "./CategoryModal";
import { updateCategory } from "../../api/categories/updateCategory";
import { toggleStatus } from "../../api/categories/toggleStatus";

export default function CategoryTable({ searchTerm, refreshSignal }) {
  const { t } = useTranslation();

  const [categories, setCategories] = useState([]);
  const debouncedValue = useDebounce(searchTerm, 1000);

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [meta, setMeta] = useState({});

  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  const [editingCategory, setEditingCategory] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchCategories = async () => {
    setIsLoading(true);
    const { data, message, success } = await getAllCategories(
      page,
      limit,
      debouncedValue,
    );
    setIsLoading(false);

    if (success) {
      setCategories(data.data);
      setMeta(data.meta);
    } else {
      toast.error(message);
      setIsError(true);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, [page, limit, debouncedValue, refreshSignal]);

  useEffect(() => {
    setPage(1);
  }, [debouncedValue]);

  const handleLimitChange = (e) => {
    setLimit(Number(e.target.value));
    setPage(1);
  };

  const handleUpdate = async (
    updateFormData,
    setIsModalLoading,
    setModalFormData,
  ) => {
    const { id, ...payload } = updateFormData;
    setIsModalLoading(true);
    const { success, message } = await updateCategory(id, payload);
    setIsModalLoading(false);

    if (success) {
      await fetchCategories();
      setIsModalOpen(false);
      setEditingCategory(null);
      setModalFormData({
        id: "",
        nameEn: "",
        nameAr: "",
        descriptionEn: "",
        descriptionAr: "",
      });
      toast.success(message);
    } else {
      toast.error(message);
    }
  };
  const handleToggleStatus = async (categoryId) => {
    const { message, success } = await toggleStatus(categoryId);

    if (success) {
      await fetchCategories();
      toast.success(message);
    } else {
      toast.error(message);
    }
  };

  if (isLoading) return <CustomLoader />;
  if (isError) return <GenericError />;

  return (
    <>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse whitespace-nowrap">
          <thead>
            <tr className="bg-gray-50/80 text-gray-500 text-xs uppercase tracking-wider border-b border-gray-100">
              <th className="p-4 font-bold">
                {t("categoryTable.categoryName", "Category (EN / AR)")}
              </th>
              <th className="p-4 font-bold">
                {t("categoryTable.categorDescription", "Description (EN / AR)")}
              </th>
              <th className="p-4 font-bold">{t("categoryTable.slug", "Slug")}</th>
              <th className="p-4 font-bold">{t("categoryTable.status", "Status")}</th>
              <th className="p-4 font-bold text-right">
                {t("categoryTable.actions", "Actions")}
              </th>
            </tr>
          </thead>
          <tbody className="text-sm divide-y divide-gray-100">
            {categories.length > 0 ? (
              categories.map((category) => (
                <tr
                  key={category.id}
                  className="hover:bg-gray-50/50 transition-colors"
                >
                  <td className="p-4">
                    <div className="font-bold text-gray-900">
                      {category.nameEn}
                    </div>
                    <div className="font-medium text-gray-500 text-xs mt-0.5">
                      {category.nameAr}
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="font-bold text-gray-900">
                      {category.descriptionEn}
                    </div>
                    <div className="font-medium text-gray-500 text-xs mt-0.5">
                      {category.descriptionAr}
                    </div>
                  </td>
                  <td className="p-4 font-medium text-gray-600 font-mono text-xs">
                    /{category.slug}
                  </td>
                  <td className="p-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold ${
                        category.isActive
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {category.isActive
                        ? t("categoryTable.active", "Active")
                        : t("categoryTable.inactive", "Inactive")}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => {
                          setEditingCategory(category);
                          setIsModalOpen(true);
                        }}
                        className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title={t("categoryTable.edit", "Edit")}
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleToggleStatus(category.id)}
                        className={`p-1.5 rounded-lg transition-colors ${
                          category.isActive
                            ? "text-orange-500 hover:bg-orange-50"
                            : "text-green-600 hover:bg-green-50"
                        }`}
                        title={
                          category.isActive
                            ? t("categoryTable.deactivate", "Deactivate")
                            : t("categoryTable.activate", "Activate")
                        }
                      >
                        {category.isActive ? (
                          <PowerOff className="h-4 w-4" />
                        ) : (
                          <Power className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="5"
                  className="p-8 text-center text-gray-500 font-medium"
                >
                  {t("categoryTable.noCategoriesFound", "No categories found.")}
                </td>
              </tr>
            )}
          </tbody>
        </table>
        <div className="flex items-center justify-between mt-4 px-2">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">{t("categoryTable.show")}</span>
            <select
              value={limit}
              onChange={handleLimitChange}
              className="border rounded px-2 py-1 text-sm"
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={20}>20</option>
              <option value={50}>50</option>
            </select>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setPage((p) => p - 1)}
              disabled={page === 1}
              className="px-3 py-1 text-sm bg-gray-100 rounded hover:bg-gray-200 disabled:opacity-50"
            >
              {t("categoryTable.previous")}
            </button>
            <span className="text-sm text-gray-600">
              {t("categoryTable.page")} {meta?.page || page} / {meta?.totalPages || 1}
            </span>
            <button
              onClick={() => setPage((p) => p + 1)}
              disabled={page === meta?.totalPages}
              className="px-3 py-1 text-sm bg-gray-100 rounded hover:bg-gray-200 disabled:opacity-50"
            >
              {t("categoryTable.next")}
            </button>
          </div>
        </div>
      </div>
      <CategoryModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingCategory(null);
        }}
        onSave={handleUpdate}
        category={editingCategory}
      />
    </>
  );
}
