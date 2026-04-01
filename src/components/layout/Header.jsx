import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "../common/LanguageSwitcher";
import {
  Search,
  Menu,
  X,
  Bell,
  User,
  Settings,
  LogOut,
  ChevronDown,
  AlertCircle,
} from "lucide-react";

export default function Header() {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { t } = useTranslation();

  const profileRef = useRef(null);
  useEffect(() => {
    function handleClickOutside(event) {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50 w-full font-sans shadow-sm transition-all">
      <div className="flex items-center justify-between h-16 px-4 sm:px-6">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-gray-500 hover:text-orange-600 hover:bg-orange-50 rounded-xl transition-all focus:outline-none"
          >
            {isMobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
          <h1 className="text-lg font-extrabold text-gray-800 tracking-tight truncate max-w-37.5 sm:max-w-xs">
            {t("header.adminTitle")}
          </h1>
        </div>
        <div className="hidden lg:flex flex-1 max-w-xl mx-8">
          <div className="relative w-full group">
            <div className="absolute inset-y-0 inset-s-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-gray-400 group-focus-within:text-orange-500 transition-colors" />
            </div>
            <input
              type="text"
              placeholder={t("header.search", "Search orders, customers, or products...")}
              className="block w-full pl-11 pr-12 py-2.5 border border-gray-200 rounded-full text-sm font-medium bg-gray-50 placeholder-gray-400 focus:outline-none focus:bg-white focus:border-orange-400 focus:ring-4 focus:ring-orange-500/20 transition-all shadow-inner"
            />
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-4">
          <div className="hidden sm:block">
            <LanguageSwitcher />
          </div>
          <div className="hidden md:flex items-center gap-2 border-r border-gray-200 pr-4 mr-2">
            <Link
              to="/complaints"
              className="relative p-2 text-gray-500 hover:text-orange-600 hover:bg-orange-50 rounded-xl transition-all focus:outline-none focus:ring-4 focus:ring-orange-500/20 group"
              title={t("header.complaints", "Customer Complaints")}
            >
              <AlertCircle className="h-5 w-5" />
              <span className="absolute top-1.5 right-1.5 block h-2 w-2 rounded-full bg-orange-500 ring-2 ring-white"></span>
            </Link>
          </div>
          <button
            className="p-2 text-gray-500 hover:text-orange-600 hover:bg-orange-50 rounded-xl transition-all focus:outline-none focus:ring-4 focus:ring-orange-500/20 relative"
            aria-label="Notifications"
          >
            <Bell className="h-5 w-5" />
            <span className="absolute top-1.5 right-1.5 block h-2 w-2 rounded-full bg-orange-500 ring-2 ring-white"></span>
          </button>
          <div className="relative" ref={profileRef}>
            <button
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="flex items-center gap-2 p-1.5 pl-3 hover:bg-gray-50 rounded-2xl transition-all focus:outline-none focus:ring-4 focus:ring-orange-500/20 border border-transparent hover:border-gray-100"
              aria-expanded={isProfileOpen}
            >
              <div className="hidden lg:flex flex-col text-right">
                <span className="text-sm font-bold text-gray-900 leading-none">
                  Admin User
                </span>
                <span className="text-xs font-medium text-gray-500 mt-1">Store Manager</span>
              </div>
              <div className="h-9 w-9 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center font-bold text-sm border-2 border-orange-200 shadow-sm">
                AU
              </div>
              <ChevronDown className="h-4 w-4 text-gray-400 hidden sm:block" />
            </button>
            {isProfileOpen && (
              <div className="absolute right-0 mt-3 w-56 bg-white rounded-2xl shadow-xl py-2 border border-gray-100 z-50 animate-in fade-in slide-in-from-top-2 origin-top-right">
                <div className="px-5 py-3 border-b border-gray-50 lg:hidden mb-1">
                  <p className="text-sm font-bold text-gray-900">Admin User</p>
                  <p className="text-xs font-medium text-gray-500">Store Manager</p>
                </div>
                <div className="px-2">
                  <Link
                    to="/profile"
                    className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-orange-50 hover:text-orange-600 rounded-xl transition-colors"
                    onClick={() => setIsProfileOpen(false)}
                  >
                    <User className="h-4 w-4" />
                    {t("header.profile", "My Profile")}
                  </Link>
                </div>
                <div className="border-t border-gray-50 my-2"></div>
                <div className="px-2">
                  <button
                    className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 rounded-xl text-left transition-colors"
                    onClick={() => setIsProfileOpen(false)}
                  >
                    <LogOut className="h-4 w-4" />
                    {t("header.signOut", "Sign Out")}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-gray-100 bg-gray-50/50 backdrop-blur-sm px-4 py-4 space-y-4 shadow-inner absolute w-full z-40 animate-in slide-in-from-top-2">
          <div className="relative">
            <div className="absolute inset-y-0 inset-s-0 pl-3.5 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder={t("header.search", "Search orders...")}
              className="block w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm font-medium bg-white focus:outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-500/20 shadow-sm"
            />
          </div>
          <div className="pt-2">
            <Link
              to="/complaints"
              className="flex items-center justify-center gap-2 p-3 bg-white border border-gray-200 rounded-xl text-sm font-bold text-gray-700 hover:bg-orange-50 hover:text-orange-600 hover:border-orange-200 transition-colors shadow-sm"
            >
              <AlertCircle className="h-4 w-4 text-orange-500" />
              {t("header.complaints", "Customer Complaints")}
            </Link>
          </div>
          <div className="pt-4 mt-2 border-t border-gray-200 flex items-center justify-between sm:hidden">
            <span className="text-sm font-bold text-gray-500">
              {t("header.language", "Language")}
            </span>
            <LanguageSwitcher />
          </div>
        </div>
      )}
    </header>
  );
}