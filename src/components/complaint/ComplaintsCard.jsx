import { useTranslation } from "react-i18next";
import {
  Mail,
  Calendar,
  User,
  ShoppingCart,
  CheckCircle2,
  Clock,
  CheckCircle,
} from "lucide-react";

export default function ComplaintCard({ complaint, onCickMarkAsSolve }) {
  const { t } = useTranslation();

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 flex flex-col h-full group">
      <div className="flex justify-between items-start mb-4 gap-4">
        <h2 className="text-lg font-bold text-gray-800 line-clamp-1 group-hover:text-orange-600 transition-colors">
          {complaint.title}
        </h2>
        <span
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide ${
            complaint.status === "PENDING"
              ? "bg-orange-50 text-orange-600 border border-orange-200"
              : "bg-green-50 text-green-600 border border-green-200"
          }`}
        >
          {complaint.status === "PENDING" ? (
            <Clock className="w-3.5 h-3.5" />
          ) : (
            <CheckCircle2 className="w-3.5 h-3.5" />
          )}
          {complaint.status === "PENDING"
            ? t("complaint.pending")
            : t("complaint.solved")}
        </span>
      </div>
      <p className="text-gray-600 text-sm mb-6 line-clamp-3 grow leading-relaxed">
        {complaint.complaintDetail}
      </p>
      <div className="bg-gray-50 rounded-xl p-4 mb-6 space-y-3 border border-gray-100">
        <div className="flex items-center text-sm text-gray-600">
          <ShoppingCart className="w-4 h-4 me-3 text-gray-400 shrink-0" />
          <span className="font-medium w-24 text-gray-700 shrink-0">
            {t("complaint.orderId")}:
          </span>
          <span className="font-mono text-xs truncate bg-white px-2 py-1 rounded border border-gray-200 flex-1 text-gray-500">
            {complaint.orderId || t("complaint.na")}
          </span>
        </div>
        <div className="flex items-center text-sm text-gray-600">
          <User className="w-4 h-4 me-3 text-gray-400 shrink-0" />
          <span className="font-medium w-24 text-gray-700 shrink-0">
            {t("complaint.userId")}:
          </span>
          <span className="font-mono text-xs truncate bg-white px-2 py-1 rounded border border-gray-200 flex-1 text-gray-500">
            {complaint.userId || t("complaint.na")}
          </span>
        </div>
        <div className="flex items-center text-sm text-gray-600">
          <Mail className="w-4 h-4 me-3 text-gray-400 shrink-0" />
          <span className="font-medium w-24 text-gray-700 shrink-0">
            {t("complaint.email")}:
          </span>
          <span
            className="truncate flex-1 text-gray-600"
            title={complaint.email}
          >
            {complaint.email}
          </span>
        </div>
        <div className="flex items-center text-sm text-gray-600">
          <Calendar className="w-4 h-4 me-3 text-gray-400 shrink-0" />
          <span className="font-medium w-24 text-gray-700 shrink-0">
            {t("complaint.date")}:
          </span>
          <span className="flex-1 text-gray-600">
            {new Date(complaint.createdAt).toLocaleDateString()}
          </span>
        </div>
      </div>
      <button
        onClick={() => onCickMarkAsSolve(complaint.id)}
        disabled={complaint.status === "SOLVED"}
        className={`w-full py-2.5 px-4 rounded-xl font-medium transition-all duration-200 flex items-center justify-center gap-2 ${
          complaint.status === "SOLVED"
            ? "bg-gray-100 text-gray-400 cursor-not-allowed"
            : "bg-orange-500 text-white hover:bg-orange-600 hover:shadow-md hover:shadow-orange-500/20 active:transform active:scale-[0.98]"
        }`}
      >
        {complaint.status === "SOLVED" && <CheckCircle className="w-4 h-4" />}
        {t("complaint.markAsSolved")}
      </button>
    </div>
  );
}