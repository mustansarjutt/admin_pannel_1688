import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Plus } from "lucide-react";
import ProductTable from "../components/product/ProductTable";
import ProductFilters from "../components/product/ProductFilters";
import ProductPagination from "../components/product/ProductPagination";
import { getAllProducts } from "../api/products/getAllProducts";
import { toast } from "react-hot-toast";
import GenericError from "../components/common/GenericError";
import CustomLoader from "../components/common/CustomLoader";
import { useNavigate } from "react-router-dom";

export default function ManageProducts() {
  const { t } = useTranslation();
  
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [meta, setMeta] = useState(null);

  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  const [queryParams, setQueryParams] = useState({
    page: 1,
    limit: 10,
    search: "",
    minPrice: undefined,
    maxPrice: undefined,
  });

  const fetchProducts = async () => {
    setIsLoading(true);
    const { success, data, message } = await getAllProducts(queryParams);
    setIsLoading(false);

    if (success) {
      setProducts(data.data);
      setMeta(data.meta);
    } else {
      setIsError(true);
      toast.error(message);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [queryParams]);

  const handleApplyFilters = (newFilters) => {
    setQueryParams((prev) => ({ ...prev, ...newFilters }));
  };

  const handlePageChange = (newPage) => {
    setQueryParams((prev) => ({ ...prev, page: newPage }));
  };

  const handleToggleStatus = (id) => {
    setProducts(
      products.map((p) => (p.id === id ? { ...p, isActive: !p.isActive } : p)),
    );
  };

  const handleDeleteProduct = (id) => {
    if (
      window.confirm(
        t("manageProducts.confirmDelete", "Are you sure you want to delete this?"),
      )
    ) {
      setProducts(products.filter((p) => p.id !== id));
    }
  };

  if (isLoading) return <CustomLoader />;
  if (isError) return <GenericError />;

  return (
    <div className="p-4 sm:p-6 lg:p-8 font-sans bg-gray-50/50 min-h-screen">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">
            {t("manageProducts.manageProduct", "Manage Products")}
          </h1>
          <p className="text-sm font-medium text-gray-500 mt-1">
            {t(
              "manageProducts.productsSubtitle",
              "View, filter, and manage your inventory.",
            )}
          </p>
        </div>
        <button
          onClick={() => navigate("/products/create")}
          className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-4 py-2.5 rounded-xl font-bold transition-all shadow-sm focus:ring-4 focus:ring-orange-500/20 w-full sm:w-auto justify-center">
          <Plus className="h-5 w-5" />
          {t("manageProducts.addProduct", "Add Product")}
        </button>
      </div>
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden relative">
        <ProductFilters
          onApplyFilters={handleApplyFilters}
          initialLimit={queryParams.limit}
        />
        <ProductTable
          products={products}
          onEdit={(id) => console.log("Edit:", id)}
          onToggleStatus={handleToggleStatus}
          onDelete={handleDeleteProduct}
        />
        <ProductPagination meta={meta} onPageChange={handlePageChange} />
      </div>
    </div>
  );
}
