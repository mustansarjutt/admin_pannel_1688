import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { RouterProvider, createBrowserRouter } from 'react-router-dom'
import './i18n.js'
import Dashboard from './pages/Dashboard.jsx'
import ManageCategories from './pages/ManageCategories.jsx'
import ManageProducts from './pages/ManageProducts.jsx'
import CreateProduct from './pages/CreateProduct.jsx'
import ProductDetail from './pages/ProductDetail.jsx'
import OrderComplaints from './pages/OrderComplaints.jsx'
import UserContacts from './pages/UserContacts.jsx'
import ManageOrders from './pages/ManageOrders.jsx'
import { Provider } from 'react-redux'
import { store } from './app/store.js'

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <Dashboard />
      },
      {
        path: "categories",
        element: <ManageCategories />
      },
      {
        path: "products",
        element: <ManageProducts />
      },
      {
        path: "products/create",
        element: <CreateProduct />
      },
      {
        path: ":slug/product",
        element: <ProductDetail />
      },
      {
        path: "complaints",
        element: <OrderComplaints />
      },
      {
        path: "user-contacts",
        element: <UserContacts />
      },
      {
        path: "manage-orders",
        element: <ManageOrders />
      }
    ]
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>,
)
