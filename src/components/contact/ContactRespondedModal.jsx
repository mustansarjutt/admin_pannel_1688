import { useTranslation } from "react-i18next";
import { X, Loader2 } from "lucide-react";
import { useState, useEffect } from "react";

export default function ContactRespondedModal({ isOpen, onClose, onConfirm }) {
  const { t } = useTranslation();

  const [adminComment, setAdminComment] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setAdminComment("");
      setIsLoading(false);
    }
  }, [isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    await onConfirm(adminComment);
    setIsLoading(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/50 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 max-h-[90vh] flex flex-col">
        <div className="flex justify-between items-center p-5 border-b border-gray-100 shrink-0">
          <h2 className="text-lg font-bold text-gray-900">
            {t("contact.respondModalTitle", "Mark Contact Query as Responded")}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 p-1 rounded-lg hover:bg-gray-100 transition-colors focus:outline-none"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="p-5 overflow-y-auto">
          <form
            id="respondContactForm"
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">
                {t("contact.adminCommentLabel", "Admin Comment (Optional)")}
              </label>
              <textarea
                name="adminComment"
                value={adminComment}
                onChange={(e) => setAdminComment(e.target.value)}
                rows="4"
                placeholder={t(
                  "contact.adminCommentPlaceholder",
                  "Enter any notes about how this query was handled...",
                )}
                className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 resize-none"
              ></textarea>
            </div>
          </form>
        </div>
        <div className="p-5 border-t border-gray-100 flex justify-end gap-3 shrink-0 bg-gray-50/50">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-bold text-gray-600 hover:bg-gray-200 bg-gray-100 rounded-xl transition-colors"
          >
            {t("contact.cancel", "Cancel")}
          </button>
          <button
            type="submit"
            form="respondContactForm"
            disabled={isLoading}
            className={`px-4 py-2 flex items-center gap-2 text-sm font-bold text-white hover:bg-orange-600 rounded-xl transition-colors shadow-sm ${
              isLoading ? "cursor-not-allowed bg-orange-400" : "bg-orange-500"
            }`}
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>{t("contact.responding", "Responding...")}</span>
              </>
            ) : (
              <span>
                {t("contact.confirmRespond", "Confirm & Mark Responded")}
              </span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}