import { Outlet } from "react-router-dom";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import { Toaster } from "react-hot-toast";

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
  return (
    <div>
      <Header />
      <Outlet />
      <Footer />
      <Toaster toastOptions={toastOptions} />
    </div>
  );
}