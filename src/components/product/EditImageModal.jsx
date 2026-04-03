import { useState, useEffect } from "react";
import { X, ImagePlus, Loader2, Trash2 } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function EditImagesModal({
  isOpen,
  onClose,
  initialData,
  onSave,
}) {
  const { t } = useTranslation();

  const [keptExistingUrls, setKeptExistingUrls] = useState([]);

  const [newFiles, setNewFiles] = useState([]);
  const [newPreviews, setNewPreviews] = useState([]);

  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen && initialData) {
      setKeptExistingUrls(initialData.existingImages || []);
      setNewFiles([]);
      setNewPreviews([]);
      setIsSubmitting(false);
    }
  }, [isOpen, initialData]);

  useEffect(() => {
    if (!isOpen) {
      newPreviews.forEach(URL.revokeObjectURL);
    }
  }, [isOpen, newPreviews]);

  if (!isOpen) return null;

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;

    setNewFiles((prev) => [...prev, ...files]);

    const filePreviews = files.map((file) => URL.createObjectURL(file));
    setNewPreviews((prev) => [...prev, ...filePreviews]);

    e.target.value = "";
  };

  const handleRemoveExisting = (indexToRemove) => {
    setKeptExistingUrls((prev) => prev.filter((_, i) => i !== indexToRemove));
  };

  const handleRemoveNew = (indexToRemove) => {
    setNewFiles((prev) => prev.filter((_, i) => i !== indexToRemove));
    setNewPreviews((prev) => {
      URL.revokeObjectURL(prev[indexToRemove]);
      return prev.filter((_, i) => i !== indexToRemove);
    });
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);

    const formData = new FormData();

    keptExistingUrls.forEach((url) => {
      formData.append("existingImages", url);
    });

    newFiles.forEach((file) => {
      formData.append("newImages", file);
    });

    await onSave(initialData.id, formData);

    setIsSubmitting(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-3xl max-h-[90vh] flex flex-col">
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50 rounded-t-xl">
          <h2 className="text-xl font-bold text-gray-800">
            {t("editProductImage.editImages", "Edit Images")}
          </h2>
          <button
            onClick={onClose}
            disabled={isSubmitting}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors disabled:opacity-50"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 overflow-y-auto space-y-8 flex-1">
          {keptExistingUrls.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-gray-700">
                {t("editProductImage.currentImages", "Current Images")}
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {keptExistingUrls.map((url, idx) => (
                  <div
                    key={`existing-${idx}`}
                    className="relative aspect-square group rounded-lg border border-gray-200 overflow-hidden bg-gray-50"
                  >
                    <img
                      src={url}
                      alt={`Existing ${idx}`}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <button
                        onClick={() => handleRemoveExisting(idx)}
                        className="p-2 bg-white text-red-600 rounded-full hover:bg-red-50 hover:scale-110 transition-all shadow-sm"
                        title={t("editProductImage.remove", "Remove")}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-gray-700 flex items-center justify-between">
              {t("editProductImage.newImages", "Add New Images")}
              <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-700 rounded-md hover:bg-blue-100 transition-colors text-sm font-medium">
                <ImagePlus className="w-4 h-4" />
                {t("editProductImage.browseFiles", "Browse")}
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  className="hidden"
                  onChange={handleFileSelect}
                  disabled={isSubmitting}
                />
              </label>
            </h3>
            {newPreviews.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {newPreviews.map((url, idx) => (
                  <div
                    key={`new-${idx}`}
                    className="relative aspect-square group rounded-lg border-2 border-dashed border-blue-200 overflow-hidden bg-blue-50/50"
                  >
                    <img
                      src={url}
                      alt={`New preview ${idx}`}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-2 right-2 bg-blue-600 text-white text-[10px] px-2 py-0.5 rounded-full font-medium shadow-sm">
                      NEW
                    </div>
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <button
                        onClick={() => handleRemoveNew(idx)}
                        className="p-2 bg-white text-red-600 rounded-full hover:bg-red-50 hover:scale-110 transition-all shadow-sm"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="w-full p-8 border-2 border-dashed border-gray-200 rounded-xl flex flex-col items-center justify-center text-gray-500 bg-gray-50/50">
                <ImagePlus className="w-8 h-8 mb-2 text-gray-400" />
                <p className="text-sm">
                  {t("editProductImage.noNewImages", "No new images selected")}
                </p>
              </div>
            )}
          </div>
        </div>
        <div className="px-6 py-4 border-t border-gray-100 bg-gray-50/50 rounded-b-xl flex justify-end gap-3">
          <button
            onClick={onClose}
            disabled={isSubmitting}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
          >
            {t("editProductImage.cancel", "Cancel")}
          </button>
          <button
            onClick={handleSubmit}
            disabled={
              isSubmitting ||
              (keptExistingUrls.length === 0 && newFiles.length === 0)
            }
            className="flex items-center gap-2 px-5 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors shadow-sm disabled:opacity-50 disabled:bg-blue-400"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                {t("editProductImage.saving", "Saving...")}
              </>
            ) : (
              t("editProductImage.save", "Save Changes")
            )}
          </button>
        </div>
      </div>
    </div>
  );
}