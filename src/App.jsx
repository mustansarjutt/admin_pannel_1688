import { Outlet, useLocation, useNavigate } from "react-router-dom";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import { Toaster } from "react-hot-toast";
import { useEffect } from "react";
import { verifyToken } from "./api/auth/verifyToken";
import { useDispatch } from "react-redux";
import { setUserDetails, clearUserDetails } from "./features/authSlice";

const toastOptions = {
  duration: 3000,
  position: 'bottom-center',
  style: {
    textAlign: "center",
    padding: "12px 16px",
    fontSize: "16px",
  }
};

export default function App() {

  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();

  const hideLayoutRoutes = ["/sign-in", "/sign-in/verification", "/forgot-password", "/reset-password"];
  const shouldHide = hideLayoutRoutes.includes(location.pathname);

  useEffect(() => {
    const performVerification = async () => {
      const { success, data } = await verifyToken();

      if (success) {
        dispatch(setUserDetails(data?.user));
      } else {
        dispatch(clearUserDetails());
        navigate("/sign-in", { replace: true });
      }
    }

    performVerification();
  }, []);

  return (
    <div>
      {!shouldHide && <Header />}
      <Outlet />
      {!shouldHide && <Footer />}
      <Toaster toastOptions={toastOptions} />
    </div>
  );
}