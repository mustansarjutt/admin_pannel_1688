import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "react-hot-toast";
import { createDraft } from "../../api/products/createDraft";
import { getAllCategories } from "../../api/categories/getAllCategories";
import { useDispatch } from "react-redux";
import { setProductId, setProduct } from "../../features/productSlice";
import { Loader2 } from "lucide-react";
import CustomLoader from "../common/CustomLoader";
import GenericError from "../common/GenericError";


export default function Step1Draft({ onNext }) {
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    nameEn: "",
    nameAr: "",
    descriptionEn: "",
    descriptionAr: "",
    categoryId: ""
  });

  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingCategories, setIsLoadingCategories] = useState(true);
  const [isErrorCategories, setIsErrorCategories] = useState(false);

  const [categories, setCategories] = useState([]);

  const handleChangeValue = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  const fetchCategories = async () => {
    setIsLoadingCategories(true);
    const { success, data, message: _message } = await getAllCategories(undefined, undefined, undefined, true);
    setIsLoadingCategories(false);
    
    if (success) {
      setCategories(data.data);
    } else {
      setIsErrorCategories(true);
    }
  }

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleSubmitDraft = async (e) => {
    e.preventDefault();

    setIsLoading(true);
    const { success, message, data } = await createDraft(formData);
    setIsLoading(false);

    if (success) {
      dispatch(setProductId(data.product.id));
      dispatch(setProduct(data.product));
      onNext();
    } else {
      toast.error(message);
    }
  }

  if (isLoadingCategories) return <CustomLoader />;
  if (isErrorCategories) return <GenericError />;

  return (
    <form
      onSubmit={handleSubmitDraft}
      className="space-y-6 animate-in fade-in"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">
            {t("draftProduct.nameEn", "Name (English)")} *
          </label>
          <input
            name="nameEn"
            required
            type="text"
            value={formData.nameEn}
            onChange={handleChangeValue}
            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
          />
        </div>
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">
            {t("draftProduct.nameAr", "Name (Arabic)")} *
          </label>
          <input
            name="nameAr"
            required
            type="text"
            value={formData.nameAr}
            onChange={handleChangeValue}
            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
          />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">
            {t("draftProduct.descriptionEn", "Description (English)")}
          </label>
          <textarea
            name="descriptionEn"
            rows="4"
            value={formData.descriptionEn}
            onChange={handleChangeValue}
            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 resize-none"
          ></textarea>
        </div>
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">
            {t("draftProduct.descriptionAr", "Description (Arabic)")}
          </label>
          <textarea
            name="descriptionAr"
            rows="4"
            value={formData.descriptionAr}
            onChange={handleChangeValue}
            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 resize-none"
          ></textarea>
        </div>
      </div>
      <div>
        <label className="block text-sm font-bold text-gray-700 mb-1">
          {t("draftProduct.category", "Category")} *
        </label>
        <select
          name="categoryId"
          required
          value={formData.categoryId}
          onChange={handleChangeValue}
          className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 bg-white"
        >
          <option value="" disabled>
            {t("draftProduct.selectCategory", "Select a category")}
          </option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nameEn}
            </option>
          ))}
        </select>
      </div>
      <div className="flex justify-end pt-4 border-t border-gray-100">
        <button
          type="submit"
          disabled={isLoading}
          className={`${isLoading ? "bg-orange-400 cursor-not-allowed" : "bg-orange-500"} hover:bg-orange-600 text-white px-6 py-2.5 rounded-xl font-bold transition-all shadow-sm`}
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" /> {" "}
              <span>{t("commons.loading", "Loading...")}</span>
            </>
          ) : (
            <span>{t("commons.nextStep", "Next Step")} →</span>
          )}
        </button>
      </div>
    </form>
  );
}