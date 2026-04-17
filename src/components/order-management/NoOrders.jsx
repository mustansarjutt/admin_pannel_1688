import { PackageX } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function NoOrders() {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] py-16 px-4 bg-white rounded-xl shadow-sm border border-gray-100 text-center">
      <div className="w-20 h-20 bg-orange-50 rounded-full flex items-center justify-center mb-4">
        <PackageX size={40} className="text-orange-500" />
      </div>
      <h3 className="text-lg font-bold text-gray-900 mb-2">
        {t("manageOrder.emptyState.title")}
      </h3>
      <p className="text-gray-500 max-w-sm mx-auto text-sm">
        {t("manageOrder.emptyState.description")}
      </p>
    </div>
  );
}