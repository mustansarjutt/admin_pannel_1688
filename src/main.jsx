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
import { Provider } from "react-redux";
import { store } from "./app/store.js";
import AuthGuard from "./components/common/AuthGuard.jsx";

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
