import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "../common/LanguageSwitcher";
import {
  Menu,
  X,
  Bell,
  User,
  LogOut,
  ChevronDown,
  AlertCircle,
} from "lucide-react";
import { toast } from "react-hot-toast";
import { logout } from "../../api/auth/logout";
import { useDispatch, useSelector } from "react-redux";
import { clearUserDetails } from "../../features/authSlice";

export default function Header() {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { t } = useTranslation();

  const profileRef = useRef(null);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const userDetails = useSelector(state => state.auth?.user);
  
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  useEffect(() => {
    function handleClickOutside(event) {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    const { message, success } = await logout();
    setIsLoggingOut(false);
    setIsProfileOpen(false);

    if (success) {
      toast.success(message);
      dispatch(clearUserDetails());
      navigate("/sign-in", { replace: true });
    } else {
      toast.error(message);
    }
  }

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 w-full font-sans shadow-sm transition-all">
      <div className="flex items-center justify-between h-16 px-4 sm:px-6">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-gray-600 hover:text-orange-600 hover:bg-orange-50 rounded-lg transition-colors focus:outline-none"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
          <h1 className="text-xl font-bold text-gray-900 tracking-tight truncate max-w-50 sm:max-w-xs">
            {t("header.adminTitle")}
          </h1>
        </div>
        <div className="flex items-center gap-2 sm:gap-4">
          <div className="hidden sm:block">
            <LanguageSwitcher />
          </div>
          <div className="hidden md:flex items-center gap-2 border-e border-gray-200 pe-4 me-2">
            <Link
              to="/complaints"
              className="relative p-2 text-gray-500 hover:text-orange-600 hover:bg-orange-50 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500/20"
              title={t("header.complaints", "Customer Complaints")}
            >
              <AlertCircle className="h-5 w-5" />
              <span className="absolute top-1.5 inset-e-1.5 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"></span>
            </Link>
          </div>
          <button
            className="relative p-2 text-gray-500 hover:text-orange-600 hover:bg-orange-50 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500/20"
            aria-label="Notifications"
          >
            <Bell className="h-5 w-5" />
            <span className="absolute top-1.5 inset-e-1.5 block h-2 w-2 rounded-full bg-orange-500 ring-2 ring-white"></span>
          </button>
          <div className="relative" ref={profileRef}>
            <button
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="flex items-center gap-3 p-1 hover:bg-gray-50 rounded-full transition-all focus:outline-none focus:ring-2 focus:ring-orange-500/20 border border-transparent hover:border-gray-200"
              aria-expanded={isProfileOpen}
            >
              <div className="hidden lg:flex flex-col text-end ps-2">
                <span className="text-sm font-semibold text-gray-900 leading-tight">
                  {`${userDetails?.firstName} ${userDetails?.lastName}` || "Admin User"}
                </span>
                <span className="text-xs font-medium text-gray-500 mt-0.5">
                  Store Manager
                </span>
              </div>
              <div className="h-9 w-9 rounded-full bg-linear-to-tr from-orange-100 to-orange-50 text-orange-600 flex items-center justify-center font-bold text-sm border border-orange-200 shadow-sm">
                {`${userDetails?.firstName[0]}${userDetails?.lastName[0]}` || "AU"}
              </div>
              <ChevronDown className="h-4 w-4 text-gray-400 hidden sm:block me-1" />
            </button>
            {isProfileOpen && (
              <div className="absolute inset-e-0 mt-3 w-56 bg-white rounded-xl shadow-lg py-2 border border-gray-100 z-50">
                <div className="px-4 py-3 border-b border-gray-50 lg:hidden mb-1">
                  <p className="text-sm font-semibold text-gray-900">
                    {`${userDetails?.firstName} ${userDetails?.lastName}` || "Admin User"}
                  </p>
                  <p className="text-xs font-medium text-gray-500">
                    Store Manager
                  </p>
                </div>
                <div className="px-2">
                  <Link
                    to="/profile"
                    className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-orange-50 hover:text-orange-600 rounded-lg transition-colors"
                    onClick={() => setIsProfileOpen(false)}
                  >
                    <User className="h-4 w-4" />
                    {t("header.profile", "My Profile")}
                  </Link>
                </div>
                <div className="border-t border-gray-100 my-1"></div>
                <div className="px-2">
                  <button
                    className={`w-full flex items-center gap-3 px-3 py-2 text-sm font-medium ${isLoggingOut ? "cursor-not-allowed text-red-400" : "text-red-600"} hover:bg-red-50 rounded-lg text-start transition-colors focus:outline-none`}
                    onClick={handleLogout}
                    disabled={isLoggingOut}
                  >
                    <LogOut className="h-4 w-4" />
                    {t("header.logout", "Logout")}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white px-4 py-3 space-y-3 shadow-md absolute w-full z-40">
          <div>
            <Link
              to="/complaints"
              className="flex items-center justify-center gap-2 p-2.5 bg-gray-50 border border-gray-100 rounded-lg text-sm font-semibold text-gray-700 hover:bg-orange-50 hover:text-orange-600 hover:border-orange-200 transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <AlertCircle className="h-4 w-4 text-orange-500" />
              {t("header.complaints", "Customer Complaints")}
            </Link>
          </div>
          <div className="pt-2 border-t border-gray-100 flex items-center justify-between sm:hidden">
            <span className="text-sm font-semibold text-gray-600">
              {t("header.language", "Language")}
            </span>
            <LanguageSwitcher />
          </div>
        </div>
      )}
    </header>
  );
}