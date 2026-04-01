import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function Footer() {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-gray-100 py-4 px-4 sm:px-6 w-full font-sans mt-auto transition-all">
      <div className="max-w-full mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-sm font-medium text-gray-500 text-center md:text-left">
          © {currentYear}{" "}
          <span className="font-bold text-gray-700">{t("footer.title")}</span>.{" "}
          {t("footer.allRightsReserved", "All rights reserved.")}
        </div>
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-medium text-gray-500">
          <Link
            to="/documentation"
            className="hover:text-orange-600 transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500/20 rounded"
          >
            {t("footer.documentation", "Documentation")}
          </Link>
          <Link
            to="/support"
            className="hover:text-orange-600 transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500/20 rounded"
          >
            {t("footer.support", "Support")}
          </Link>
          <Link
            to="/terms"
            className="hover:text-orange-600 transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500/20 rounded"
          >
            {t("footer.terms", "Terms & Policies")}
          </Link>
        </div>
        <div className="hidden lg:block">
          <span className="text-xs font-bold text-gray-400 bg-gray-50 border border-gray-100 px-2.5 py-1 rounded-md shadow-sm">
            {t("footer.version", "v2.4.1")}
          </span>
        </div>
      </div>
    </footer>
  );
}