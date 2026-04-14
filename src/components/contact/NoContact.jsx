import { MessageSquare } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function NoContact() {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-4 bg-white rounded-2xl shadow-sm border border-gray-100 min-h-[60vh]">
      <div className="bg-orange-50 p-6 rounded-full mb-6 ring-8 ring-orange-50/50">
        <MessageSquare className="w-12 h-12 text-orange-400" strokeWidth={1.5} />
      </div>
      <h3 className="text-xl font-bold text-gray-800 mb-2">
        {t("contact.noContactsTitle")}
      </h3>
      <p className="text-gray-500 max-w-sm mx-auto leading-relaxed">
        {t("contact.noContactsDesc")}
      </p>
    </div>
  );
}