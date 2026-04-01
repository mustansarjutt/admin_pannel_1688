import { useTranslation } from "react-i18next";
import {
  Eye,
  Power,
  PowerOff,
  Image as ImageIcon,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function ProductTable({
  products,
  onToggleStatus
}) {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse whitespace-nowrap">
        <thead>
          <tr className="bg-gray-50/80 text-gray-500 text-xs uppercase tracking-wider border-b border-gray-100">
            <th className="p-4 font-bold">
              {t("productTable.productInfo", "Product")}
            </th>
            <th className="p-4 font-bold">{t("productTable.category", "Category")}</th>
            <th className="p-4 font-bold">{t("productTable.price", "Price")}</th>
            <th className="p-4 font-bold text-center">
              {t("productTable.stock", "Total Stock")}
            </th>
            <th className="p-4 font-bold">{t("productTable.status", "Status")}</th>
            <th className="p-4 font-bold text-right">
              {t("productTable.actions", "Actions")}
            </th>
          </tr>
        </thead>
        <tbody className="text-sm divide-y divide-gray-100">
          {products.length > 0 ? (
            products.map((product) => {
              const primaryImage =
                product.images?.find((img) => img.isPrimary) ||
                product.images?.[0];

              const prices = product.variants?.map((v) =>
                parseFloat(v.price),
              ) || [0];
              const minPrice = Math.min(...prices);
              const maxPrice = Math.max(...prices);
              const priceDisplay =
                minPrice === maxPrice
                  ? `$${minPrice}`
                  : `$${minPrice} - $${maxPrice}`;

              const totalStock =
                product.variants?.reduce((acc, v) => acc + v.stock, 0) || 0;
              return (
                <tr
                  key={product.id}
                  className="hover:bg-gray-50/50 transition-colors"
                >
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="h-12 w-12 rounded-lg border border-gray-200 bg-gray-50 flex items-center justify-center shrink-0 overflow-hidden">
                        {primaryImage ? (
                          <img
                            src={primaryImage.url}
                            alt={primaryImage.altText}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <ImageIcon className="h-5 w-5 text-gray-400" />
                        )}
                      </div>
                      <div>
                        <div
                          className="font-bold text-gray-900 max-w-50 truncate"
                          title={product.nameEn}
                        >
                          {product.nameEn}
                        </div>
                        <div
                          className="font-medium text-gray-500 text-xs mt-0.5 max-w-50 truncate"
                          title={product.nameAr}
                        >
                          {product.nameAr}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="font-medium text-gray-900">
                      {product.category?.nameEn}
                    </div>
                    <div className="text-xs text-gray-500 mt-0.5">
                      {product.category?.nameAr}
                    </div>
                  </td>
                  <td className="p-4 font-bold text-gray-700">
                    {priceDisplay}
                  </td>
                  <td className="p-4 text-center">
                    <span
                      className={`inline-flex items-center justify-center px-2.5 py-1 rounded-md text-xs font-bold ${
                        totalStock === 0
                          ? "bg-red-100 text-red-700"
                          : totalStock < 15
                            ? "bg-orange-100 text-orange-700"
                            : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {totalStock} {t("productTable.units", "units")}
                    </span>
                  </td>
                  <td className="p-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold ${
                        product.isActive
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {product.isActive
                        ? t("productTable.active", "Active")
                        : t("productTable.inactive", "Inactive")}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => navigate(`/${product.slug}/product`)}
                        className="p-1.5 rounded-lg transition-colors text-blue-600 hover:bg-blue-50"
                        title={t("productTable.seeDetails", "See Details")}
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => onToggleStatus(product.id)}
                        className={`p-1.5 rounded-lg transition-colors ${
                          product.isActive
                            ? "text-orange-500 hover:bg-orange-50"
                            : "text-green-600 hover:bg-green-50"
                        }`}
                        title={
                          product.isActive
                            ? t("productTable.deactivate", "Deactivate")
                            : t("productTable.activate", "Activate")
                        }
                      >
                        {product.isActive ? (
                          <PowerOff className="h-4 w-4" />
                        ) : (
                          <Power className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td
                colSpan="6"
                className="p-8 text-center text-gray-500 font-medium"
              >
                {t("productTable.noProductsFound", "No products found.")}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
