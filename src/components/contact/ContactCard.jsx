import { useTranslation } from "react-i18next";
import {
  Mail,
  Calendar,
  User,
  CheckCircle2,
  Clock,
  CheckCircle,
  MessageSquareQuote,
} from "lucide-react";
import CopyableUUID from "../common/CopyAbleUUID";

export default function ContactCard({ contact, onRespondButtonClick }) {
  const { t } = useTranslation();

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 flex flex-col h-full group">
      <div className="flex justify-between items-start mb-4 gap-4">
        <h2 className="text-[17px] font-semibold text-gray-800 line-clamp-1 group-hover:text-orange-600 transition-colors">
          {contact.title}
        </h2>
        <span
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide shrink-0 ${
            contact.status === "NOT_RESPONDED"
              ? "bg-orange-50 text-orange-600 border border-orange-200"
              : "bg-green-50 text-green-600 border border-green-200"
          }`}
        >
          {contact.status === "NOT_RESPONDED" ? (
            <Clock className="w-3.5 h-3.5" />
          ) : (
            <CheckCircle2 className="w-3.5 h-3.5" />
          )}
          {contact.status === "NOT_RESPONDED"
            ? t("contact.notResponded")
            : t("contact.responded")}
        </span>
      </div>
      <p className="text-gray-600 text-sm mb-6 line-clamp-3 grow leading-relaxed">
        {contact.detail}
      </p>
      {contact.status === "RESPONDED" && (
        <div className="bg-green-50/50 border border-green-100 rounded-xl p-4 mb-6">
          <div className="flex items-start gap-2 text-green-800">
            <MessageSquareQuote className="w-4 h-4 mt-0.5 shrink-0 text-green-600" />
            <div>
              <span className="block text-xs font-bold uppercase tracking-wider mb-1 text-green-700">
                {t("contact.adminResponse")}
              </span>
              <p
                className={`text-sm ${
                  !contact.adminComment ? "italic text-green-600/70" : "italic"
                }`}
              >
                {contact.adminComment || t("contact.na")}
              </p>
            </div>
          </div>
        </div>
      )}
      <div className="bg-gray-50 rounded-xl p-4 mb-6 space-y-3 border border-gray-100">
        <div className="flex items-center text-sm text-gray-600">
          <User className="w-4 h-4 me-3 text-gray-400 shrink-0" />
          <span className="font-medium w-24 text-gray-700 shrink-0">
            {t("contact.userId")}:
          </span>
          <CopyableUUID value={contact.userId || t("contact.na")} />
        </div>
        <div className="flex items-center text-sm text-gray-600">
          <Mail className="w-4 h-4 me-3 text-gray-400 shrink-0" />
          <span className="font-medium w-24 text-gray-700 shrink-0">
            {t("contact.email")}:
          </span>
          <span className="truncate flex-1 text-gray-600" title={contact.email}>
            {contact.email}
          </span>
        </div>
        <div className="flex items-center text-sm text-gray-600">
          <Calendar className="w-4 h-4 me-3 text-gray-400 shrink-0" />
          <span className="font-medium w-24 text-gray-700 shrink-0">
            {t("contact.date")}:
          </span>
          <span className="flex-1 text-gray-600">
            {new Date(contact.createdAt).toLocaleDateString()}
          </span>
        </div>
      </div>
      <button
        onClick={() => onRespondButtonClick(contact.id)}
        disabled={contact.status !== "NOT_RESPONDED"}
        className={`w-full py-2.5 px-4 rounded-xl font-medium transition-all duration-200 flex items-center justify-center gap-2 ${
          contact.status !== "NOT_RESPONDED"
            ? "bg-gray-100 text-gray-400 cursor-not-allowed"
            : "bg-orange-500 text-white hover:bg-orange-600 hover:shadow-md hover:shadow-orange-500/20 active:transform active:scale-[0.98]"
        }`}
      >
        {contact.status !== "NOT_RESPONDED" ? (
          <>
            <CheckCircle className="w-4 h-4" />
            {t("contact.alreadyResponded")}
          </>
        ) : (
          t("contact.markAsResponded")
        )}
      </button>
    </div>
  );
}