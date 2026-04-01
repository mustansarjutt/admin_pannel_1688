import { useTranslation } from "react-i18next";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function ProductPagination({ meta, onPageChange }) {
  const { t } = useTranslation();

  if (!meta || meta.totalPages <= 1) return null;

  return (
    <div className="bg-white p-4 border-t border-gray-100 flex items-center justify-between text-sm font-medium text-gray-500">
      <div>
        {t("productPagination.showing", "Showing")}{" "}
        <span className="font-bold text-gray-900">{meta.itemCount}</span>{" "}
        {t("productPagination.of", "of")}{" "}
        <span className="font-bold text-gray-900">{meta.totalItems}</span>{" "}
        {t("productPagination.results", "results")}
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={() => onPageChange(meta.currentPage - 1)}
          disabled={meta.currentPage === 1}
          className="p-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 hover:text-orange-600 disabled:opacity-50 disabled:hover:bg-transparent disabled:hover:text-gray-500 transition-colors"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <div className="px-3 py-1.5 bg-gray-50 rounded-lg border border-gray-100 font-bold text-gray-700">
          {meta.currentPage} / {meta.totalPages}
        </div>
        <button
          onClick={() => onPageChange(meta.currentPage + 1)}
          disabled={meta.currentPage === meta.totalPages}
          className="p-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 hover:text-orange-600 disabled:opacity-50 disabled:hover:bg-transparent disabled:hover:text-gray-500 transition-colors"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}