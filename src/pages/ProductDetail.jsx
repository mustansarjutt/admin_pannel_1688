import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Edit,
  Package,
  CheckCircle2,
  XCircle,
  Tag,
  Layers,
  Image as ImageIcon,
} from "lucide-react";
import CustomLoader from "../components/common/CustomLoader";
import GenericError from "../components/common/GenericError";
import { getProduct } from "../api/categories/getProduct";
import EditProductModal from "../components/product/EditProductModal";
import EditImagesModal from "../components/product/EditImageModal";
import { updateProduct } from "../api/products/updateProduct";
import { toast } from "react-hot-toast";
import { updateVariant } from "../api/products/updateVariant";
import { updateProductImage } from "../api/products/updateProductImage";

export default function ProductDetail() {
  const { slug } = useParams();
  const { t, i18n } = useTranslation();

  const [isPageLoading, setIsPageLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [product, setProduct] = useState(null);

  const [modalState, setModalState] = useState({ isOpen: false, type: "" });
  const [editingInitialState, setEditingInitialState] = useState(null);

  const [isImagesModalOpen, setIsImageModalOpen] = useState(false);
  const [imageModalData, setImageModalData] = useState(null);

  useEffect(() => {
    console.log(product);
  }, [product]);

  const handleOpenProductEditModal = () => {
    setEditingInitialState({
      id: product.id,
      nameEn: product.nameEn,
      nameAr: product.nameAr,
      descriptionEn: product.descriptionEn,
      descriptionAr: product.descriptionAr
    });
    setModalState({ isOpen: true, type: "product" });
  }
  const handleOpenVariantEditModal = (variant) => {
    setEditingInitialState({
      id: variant.id,
      sku: variant.sku,
      nameEn: variant.nameEn,
      nameAr: variant.nameAr,
      price: variant.price,
      comparePrice: variant.comparePrice,
      stock: variant.stock
    });
    setModalState({ isOpen: true, type: "variant" });
  }

  const handleOpenImageEditModal = () => {
    const existingImageUrls = product.images?.map(img => img.url) || [];
    setImageModalData({
      id: product.id,
      existingImages: existingImageUrls
    });
    setIsImageModalOpen(true);
  }

  const handleCloseModal = () => {
    setEditingInitialState(null);
    setModalState({ isOpen: false, type: "" });
  }

  const handleCloseEditImageModal = () => {
    setImageModalData(null);
    setIsImageModalOpen(false);
  }

  const getLocalized = (obj, field) => {
    if (!obj) return "";
    const langSuffix = i18n.language === "ar" ? "Ar" : "En";
    return obj[`${field}${langSuffix}`] || obj[`${field}En`] || "";
  };

  const fetchProductDetails = async () => {
    setIsPageLoading(true);
    const { success, data } = await getProduct(slug);
    setIsPageLoading(false);

    if (success && data?.data) {
      setProduct(data.data);
    } else {
      setIsError(true);
    }
  };

  useEffect(() => {
    fetchProductDetails();
  }, [slug]);

  const handleUpdate = async (id, payload, setIsModalLoading, setModalFormData) => {
    const updateFn = modalState.type === "product" ? updateProduct : updateVariant;

    setIsModalLoading(true);
    const {success, message} = await updateFn(id, payload);
    setIsModalLoading(false);

    if (success) {
      setModalFormData({});
      handleCloseModal();
      toast.success(message);
      await fetchProductDetails();
    } else {
      toast.error(message);
    }
  }

  const handleImageUpdate = async (id, formData) => {
    const { success, message, data: _data } = await updateProductImage(id, formData);

    if (success) {
      toast.success(message);
      await fetchProductDetails();
    } else {
      toast.error(message);
    }
  }
  
  if (isPageLoading) return <CustomLoader />;
  if (isError || !product) return <GenericError />;
  
  const primaryImage = product.images?.find((img) => img.isPrimary) || product.images?.[0];
  const otherImages = product.images?.filter((img) => img.id !== primaryImage?.id) || [];

  return (
    <>
      <div className="max-w-7xl mx-auto p-4 md:p-6 lg:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
              {getLocalized(product, "name")}
            </h1>
            <p className="text-sm text-gray-500 mt-1 flex items-center gap-2">
              <Tag className="w-4 h-4" /> {product.slug}
            </p>
          </div>
          <button
            onClick={handleOpenProductEditModal}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm text-sm font-medium">
            <Edit className="w-4 h-4" />
            {t("productDetail.editProduct", "Edit Product")}
          </button>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                  <ImageIcon className="w-5 h-5 text-gray-500" />
                  {t("productDetail.images", "Images")}
                </h2>
                <button
                  onClick={handleOpenImageEditModal}
                  className="p-1.5 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
                >
                  <Edit className="w-4 h-4" />
                </button>
              </div>
              <div className="p-4">
                {primaryImage ? (
                  <div className="aspect-square rounded-lg bg-gray-50 border border-gray-200 overflow-hidden mb-3">
                    <img
                      src={primaryImage.url}
                      alt={
                        primaryImage.altText || getLocalized(product, "name")
                      }
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="aspect-square rounded-lg bg-gray-100 flex items-center justify-center mb-3">
                    <ImageIcon className="w-8 h-8 text-gray-400" />
                  </div>
                )}
                {otherImages.length > 0 && (
                  <div className="grid grid-cols-3 gap-2">
                    {otherImages.map((img) => (
                      <div
                        key={img.id}
                        className="aspect-square rounded-md border border-gray-200 overflow-hidden"
                      >
                        <img
                          src={img.url}
                          alt={img.altText || "Product thumbnail"}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="p-4 border-b border-gray-100 bg-gray-50/50">
                <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                  <Layers className="w-5 h-5 text-gray-500" />
                  {t("productDetail.productDetails", "Product Details")}
                </h2>
              </div>
              <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <dt className="text-sm font-medium text-gray-500">
                    {t("productDetail.category", "Category")}
                  </dt>
                  <dd className="mt-1 text-sm text-gray-900 font-medium bg-gray-50 inline-flex px-3 py-1 rounded-full border border-gray-200">
                    {getLocalized(product.category, "name")}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">
                    {t("productDetail.status", "Status")}
                  </dt>
                  <dd className="mt-1 flex items-center gap-1.5 text-sm font-medium">
                    {product.isActive ? (
                      <span className="text-green-600 flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4" />{" "}
                        {t("productDetail.active", "Active")}
                      </span>
                    ) : (
                      <span className="text-red-500 flex items-center gap-1">
                        <XCircle className="w-4 h-4" />{" "}
                        {t("productDetail.inactive", "Inactive")}
                      </span>
                    )}
                  </dd>
                </div>
                <div className="md:col-span-2">
                  <dt className="text-sm font-medium text-gray-500">
                    {t("productDetail.description", "Description")}
                  </dt>
                  <dd className="mt-1 text-sm text-gray-700 whitespace-pre-line bg-gray-50 p-4 rounded-lg border border-gray-100">
                    {getLocalized(product, "description")}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">
                    {t("productDetail.source", "Source")}
                  </dt>
                  <dd className="mt-1 text-sm text-gray-900">
                    {product.source}
                  </dd>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-4 border-b border-gray-100 bg-gray-50/50">
                <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                  <Package className="w-5 h-5 text-gray-500" />
                  {t("productDetail.variants", "Variants")} (
                  {product.variants?.length || 0})
                </h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-gray-600">
                  <thead className="bg-gray-50 text-gray-500 uppercase text-xs">
                    <tr>
                      <th className="px-6 py-4 font-medium">
                        {t("productDetail.sku", "SKU")}
                      </th>
                      <th className="px-6 py-4 font-medium">
                        {t("productDetail.name", "Name")}
                      </th>
                      <th className="px-6 py-4 font-medium">
                        {t("productDetail.price", "Price")}
                      </th>
                      <th className="px-6 py-4 font-medium">
                        {t("productDetail.stock", "Stock")}
                      </th>
                      <th className="px-6 py-4 font-medium text-right">
                        {t("productDetail.actions", "Actions")}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {product.variants?.map((variant) => (
                      <tr
                        key={variant.id}
                        className="hover:bg-gray-50 transition-colors"
                      >
                        <td className="px-6 py-4 font-mono text-xs">
                          {variant.sku}
                        </td>
                        <td className="px-6 py-4 font-medium text-gray-900">
                          {getLocalized(variant, "name")}
                        </td>
                        <td className="px-6 py-4">
                          ${variant.price}
                          {parseFloat(variant.comparePrice) > 0 && (
                            <span className="text-xs text-gray-400 line-through ml-2">
                              ${variant.comparePrice}
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                              variant.stock > 10
                                ? "bg-green-100 text-green-700"
                                : variant.stock > 0
                                  ? "bg-orange-100 text-orange-700"
                                  : "bg-red-100 text-red-700"
                            }`}
                          >
                            {variant.stock}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button
                            className="inline-flex items-center gap-1.5 p-1.5 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
                            title={t(
                              "productDetail.editVariant",
                              "Edit Variant",
                            )}
                            onClick={() => handleOpenVariantEditModal(variant)}
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                    {(!product.variants || product.variants.length === 0) && (
                      <tr>
                        <td
                          colSpan="5"
                          className="px-6 py-8 text-center text-gray-500"
                        >
                          {t("productDetail.noVariants", "No variants found.")}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
      <EditProductModal
        isOpen={modalState.isOpen}
        onClose={handleCloseModal}
        type={modalState.type}
        initialData={editingInitialState}
        onSave={handleUpdate}
      />
      <EditImagesModal
        isOpen={isImagesModalOpen}
        onClose={handleCloseEditImageModal}
        initialData={imageModalData}
        onSave={handleImageUpdate}
      />
    </>
  );
}
