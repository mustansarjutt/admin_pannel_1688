import { Check, Loader2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { publishProduct } from "../../api/products/publishProduct";
import { toast } from "react-hot-toast";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Step4Publish() {
  const { t } = useTranslation();

  const product = useSelector(state => state.product.productDetails);
  const imagesCount = useSelector(state => state.product.imagesCount);
  const variantsCount = useSelector(state => state.product.variantsCount);
  const productId = useSelector(state => state.product.productId);

  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  const handlePublishProduct = async () => {
    setIsLoading(true);
    const { data: _data, success, message } = await publishProduct(productId);
    setIsLoading(false);

    if (success) {
      navigate("/products");
      toast.success(message);
    } else {
      toast.error(message);
    }
  }

  return (
    <div className="space-y-6 animate-in fade-in">
      <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200">
        <h3 className="text-lg font-bold text-gray-900 mb-4">
          {t("publishProduct.summary", "Product Summary")}
        </h3>
        <div className="space-y-4 text-sm">
          <div className="flex justify-between pb-2 border-b border-gray-200">
            <span className="text-gray-500 font-medium">
              {t("publishProduct.name", "Name")}:
            </span>
            <span className="font-bold text-gray-900">{product?.nameEn || "N/A"}</span>
          </div>
          <div className="flex justify-between pb-2 border-b border-gray-200">
            <span className="text-gray-500 font-medium">
              {t("publishProduct.category", "Category")}:
            </span>
            <span className="font-bold text-gray-900">
              {product?.categoryId || "N/A"}
            </span>
          </div>
          <div className="flex justify-between pb-2 border-b border-gray-200">
            <span className="text-gray-500 font-medium">
              {t("publishProduct.images", "Images")}:
            </span>
            <span className="font-bold text-gray-900">
              {imagesCount} {t("publishProduct.uploaded", "uploaded")}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500 font-medium">
              {t("publishProduct.variants", "Variants")}:
            </span>
            <span className="font-bold text-gray-900">
              {variantsCount} {t("publishProduct.configured", "configured")}
            </span>
          </div>
        </div>
      </div>
      <div className="flex justify-end pt-4 border-t border-gray-100">
        <button
          type="button"
          onClick={handlePublishProduct}
          disabled={isLoading}
          className={`${isLoading ? "bg-green-500 cursor-not-allowed" : "bg-green-600"} hover:bg-green-700 text-white px-6 py-2.5 rounded-xl font-bold transition-all shadow-sm flex items-center gap-2 `}
        >
          {isLoading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Check className="h-4 w-4" />
          )}
          {isLoading ? t("publishProduct.publishing", "Publishing...") : t("publishProduct.publishProduct", "Publish Product")}
        </button>
      </div>
    </div>
  );
}
