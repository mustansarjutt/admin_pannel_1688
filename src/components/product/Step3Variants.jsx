import { Plus, Trash2, Loader2 } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useSelector, useDispatch } from "react-redux";
import { addVariants } from "../../api/products/addVariants";
import { toast } from "react-hot-toast";
import { setVariantsCount } from "../../features/productSlice";

export default function Step3Variants({ onNext }) {
  const { t } = useTranslation();

  const productId = useSelector(state => state.product.productId);
  const dispatch = useDispatch();

  const [variantsData, setVariantsData] = useState([
    { sku: "", nameEn: "", nameAr: "", price: "", comparePrice: "", stock: "" }
  ]);

  const [isLoading, setIsLoading] = useState(false);

  const addVariant = () => {
    setVariantsData((prev) => [...prev, { sku: "", nameEn: "", nameAr: "", price: "", comparePrice: "", stock: "" }]);
  };

  const removeVariant = (index) => {
    if (variantsData.length === 1) return;
    setVariantsData((prev) => prev.filter((_, i) => i !== index));
  };

  const updateVariant = (index, field, value) => {
    const newVariants = [...variantsData];
    newVariants[index][field] = value;
    setVariantsData(newVariants);
  };

  const handleSubmitVariants = async (e) => {
    e.preventDefault();

    setIsLoading(true);
    const { success, message } = await addVariants(productId, variantsData);
    setIsLoading(false);

    if (success) {
      dispatch(setVariantsCount(variantsData.length));
      onNext();
    } else {
      toast.error(message);
    }
  }

  return (
    <form
      onSubmit={handleSubmitVariants}
      className="space-y-6 animate-in fade-in"
    >
      {variantsData.map((variant, idx) => (
        <div
          key={idx}
          className="p-5 border border-gray-200 rounded-2xl bg-gray-50/50 relative"
        >
          {variantsData.length > 1 && (
            <button
              type="button"
              onClick={() => removeVariant(idx)}
              className="absolute top-4 right-4 text-red-500 hover:bg-red-50 p-1.5 rounded-lg transition-colors"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          )}
          <h4 className="text-sm font-bold text-gray-700 mb-4">
            {t("productVariants.variant", "Variant")} #{idx + 1}
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1">
                SKU *
              </label>
              <input
                required
                type="text"
                value={variant.sku}
                onChange={(e) => updateVariant(idx, "sku", e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1">
                {t("productVariants.nameEn", "Name (EN)")} *
              </label>
              <input
                required
                type="text"
                value={variant.nameEn}
                onChange={(e) => updateVariant(idx, "nameEn", e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1">
                {t("productVariants.nameAr", "Name (AR)")} *
              </label>
              <input
                required
                type="text"
                value={variant.nameAr}
                onChange={(e) => updateVariant(idx, "nameAr", e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1">
                {t("productVariants.price", "Price")} *
              </label>
              <input
                required
                type="number"
                min="0"
                step="0.01"
                value={variant.price}
                onChange={(e) => updateVariant(idx, "price", e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1">
                {t("productVariants.comparePrice", "Compare Price")}
              </label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={variant.comparePrice}
                onChange={(e) =>
                  updateVariant(idx, "comparePrice", e.target.value)
                }
                className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1">
                {t("productVariants.stock", "Stock")} *
              </label>
              <input
                required
                type="number"
                min="0"
                value={variant.stock}
                onChange={(e) => updateVariant(idx, "stock", e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
              />
            </div>
          </div>
        </div>
      ))}
      <button
        type="button"
        onClick={addVariant}
        className="flex items-center gap-2 text-orange-600 font-bold hover:bg-orange-50 px-4 py-2 rounded-xl transition-colors"
      >
        <Plus className="h-4 w-4" />{" "}
        {t("productVariants.addAnotherVariant", "Add Another Variant")}
      </button>
      <div className="flex justify-end pt-4 border-t border-gray-100">
        <button
          type="submit"
          disabled={isLoading}
          className={`${isLoading ? "bg-orange-400 cursor-not-allowed" : "bg-orange-500"} hover:bg-orange-600 text-white px-6 py-2.5 rounded-xl font-bold transition-all shadow-sm`}
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />{" "}
              <span>{t("commons.loading", "Loading...")}</span>
            </>
          ) : (
            <span>{t("productVariants.reviewPublish", "Review & Publish")} →</span>
          )}
        </button>
      </div>
    </form>
  );
}
