import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import "./i18n.js";
import Dashboard from "./pages/Dashboard.jsx";
import ManageCategories from "./pages/ManageCategories.jsx";
import ManageProducts from "./pages/ManageProducts.jsx";
import CreateProduct from "./pages/CreateProduct.jsx";
import ProductDetail from "./pages/ProductDetail.jsx";
import OrderComplaints from "./pages/OrderComplaints.jsx";
import UserContacts from "./pages/UserContacts.jsx";
import ManageOrders from "./pages/ManageOrders.jsx";
import SignIn from "./pages/SignIn.jsx";
import SignInVerification from "./pages/SignInVerification.jsx";
import AuthGuard from "./components/common/AuthGuard.jsx";
import ForgotPassword from "./pages/ForgotPassword.jsx";
import ResetPassword from "./pages/ResetPassword.jsx";
import { Provider } from "react-redux";
import { store } from "./app/store.js";
import Profile from "./pages/Profile.jsx";
import ChangePasswordPage from "./pages/ChangePassword.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: "sign-in",
        element: <SignIn />,
      },
      {
        path: "sign-in/verification",
        element: <SignInVerification />,
      },
      {
        path: "forgot-password",
        element: <ForgotPassword />
      },
      {
        path: "reset-password",
        element: <ResetPassword />
      },
      // protectedroutes
      {
        path: "categories",
        element: (
          <AuthGuard>
            <ManageCategories />
          </AuthGuard>
        ),
      },
      {
        path: "products",
        element: (
          <AuthGuard>
            <ManageProducts />
          </AuthGuard>
        ),
      },
      {
        path: "products/create",
        element: (
          <AuthGuard>
            <CreateProduct />
          </AuthGuard>
        ),
      },
      {
        path: ":slug/product",
        element: (
          <AuthGuard>
            <ProductDetail />
          </AuthGuard>
        ),
      },
      {
        path: "complaints",
        element: (
          <AuthGuard>
            <OrderComplaints />
          </AuthGuard>
        ),
      },
      {
        path: "user-contacts",
        element: (
          <AuthGuard>
            <UserContacts />
          </AuthGuard>
        ),
      },
      {
        path: "manage-orders",
        element: (
          <AuthGuard>
            <ManageOrders />
          </AuthGuard>
        ),
      },
      {
        path: "profile",
        element: (
          <AuthGuard>
            <Profile />
          </AuthGuard>
        )
      },
      {
        path: "change-password",
        element: (
          <AuthGuard>
            <ChangePasswordPage />
          </AuthGuard>
        )
      }
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>,
);
