import { useTranslation } from "react-i18next";
import { X, Loader2 } from "lucide-react";
import { useState, useEffect } from "react";

export default function CategoryModal({
  isOpen,
  onClose,
  category = null,
  onSave,
}) {
  const { t } = useTranslation();

  const [formData, setFormData] = useState({
    id: "",
    nameEn: "",
    nameAr: "",
    descriptionEn: "",
    descriptionAr: "",
  });

  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (category) {
      setFormData({
        id: category?.id,
        nameEn: category?.nameEn,
        nameAr: category?.nameAr,
        descriptionEn: category?.descriptionEn,
        descriptionAr: category?.descriptionAr,
      });
    }
  }, [category]);

  const handleChangeValue = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData, setIsLoading, setFormData);
  };

  const handleCloseModal = () => {
    setFormData({
      id: "",
      nameEn: "",
      nameAr: "",
      descriptionEn: "",
      descriptionAr: "",
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/50 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 max-h-[90vh] flex flex-col">
        <div className="flex justify-between items-center p-5 border-b border-gray-100 shrink-0">
          <h2 className="text-lg font-bold text-gray-900">
            {category
              ? t("categoryModal.editCategory", "Edit Category")
              : t("categoryModal.addCategory", "Add Category")}
          </h2>
          <button
            onClick={handleCloseModal}
            className="text-gray-400 hover:text-gray-600 p-1 rounded-lg hover:bg-gray-100 transition-colors focus:outline-none"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="p-5 overflow-y-auto">
          <form id="categoryForm" onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">
                  {t("categoryModal.nameEn", "Name (English)")}
                </label>
                <input
                  type="text"
                  name="nameEn"
                  value={formData.nameEn}
                  onChange={handleChangeValue}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">
                  {t("categoryModal.nameAr", "Name (Arabic)")}
                </label>
                <input
                  type="text"
                  name="nameAr"
                  value={formData.nameAr}
                  onChange={handleChangeValue}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">
                {t("categoryModal.descriptionEn", "Description (English)")}
              </label>
              <textarea
                name="descriptionEn"
                value={formData.descriptionEn}
                onChange={handleChangeValue}
                rows="3"
                className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 resize-none"
              ></textarea>
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">
                {t("categoryModal.descriptionAr", "Description (Arabic)")}
              </label>
              <textarea
                name="descriptionAr"
                value={formData.descriptionAr}
                onChange={handleChangeValue}
                rows="3"
                className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 resize-none"
              ></textarea>
            </div>
          </form>
        </div>
        <div className="p-5 border-t border-gray-100 flex justify-end gap-3 shrink-0 bg-gray-50/50">
          <button
            type="button"
            onClick={handleCloseModal}
            className="px-4 py-2 text-sm font-bold text-gray-600 hover:bg-gray-200 bg-gray-100 rounded-xl transition-colors"
          >
            {t("categoryModal.cancel", "Cancel")}
          </button>
          <button
            type="submit"
            form="categoryForm"
            disabled={isLoading}
            className={`px-4 py-2 text-sm font-bold text-white hover:bg-orange-600 rounded-xl transition-colors shadow-sm ${isLoading ? "cursor-not-allowed bg-orange-400" : "bg-orange-500"}`}
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>{t("categoryModal.saving", "Saving...")}</span>
              </>
            ) : (
              <span>{t("categoryModal.save", "Save Category")}</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
