import { X, UploadCloud, Loader2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import { toast } from "react-hot-toast";
import { useRef, useState } from "react";
import { uploadImages } from "../../api/products/uploadImages";
import { useSelector, useDispatch } from "react-redux";
import { setImagesCount } from "../../features/productSlice";

export default function Step2Images({ onNext }) {
  const { t } = useTranslation();

  const productId = useSelector(state => state.product.productId);

  const dispatch = useDispatch();

  const imagesRef = useRef(null);
  const [preview, setPreview] = useState([]);

  const [isLoading, setIsLoading] = useState(false);

  const handleFileChange = () => {
    const images = imagesRef.current.files;

    if (images.length > 5) { 
      toast.error(t("productImages.maxImagesWarning", "You can only upload up to 5 images."));
      return;
    }

    const urls = Array.from(images).map(image => URL.createObjectURL(image));
    setPreview(urls);
  };

  const removeImage = (index) => {
    setPreview((prev) => prev.filter((_, i) => i !== index));
  };

  const handleUploadImages = async () => {
    const images = imagesRef.current.files;

    const formData = new FormData();

    Array.from(images).forEach(image => {
      formData.append("images", image);
    });

    setIsLoading(true);
    const { message, data, success } = await uploadImages(productId, formData);
    setIsLoading(false);

    if (success) {
      dispatch(setImagesCount(data?.count));
      onNext();
    } else {
      toast.error(message);
    }
  }

  return (
    <div className="space-y-6 animate-in fade-in">
      <div className="border-2 border-dashed border-gray-300 rounded-2xl p-8 text-center hover:bg-gray-50 transition-colors relative">
        <input
          type="file"
          multiple
          accept="image/*"
          ref={imagesRef}
          onChange={handleFileChange}
          disabled={preview.length >= 5}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
        />
        <UploadCloud className="h-10 w-10 text-orange-500 mx-auto mb-3" />
        <p className="text-sm font-bold text-gray-700">
          {t("productImages.clickOrDrag", "Click or drag images to upload")}
        </p>
        <p className="text-xs text-gray-500 mt-1">
          {preview.length} / 5 {t("productImages.uploaded", "uploaded")}
        </p>
      </div>
      {preview.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {preview.map((url, idx) => (
            <div
              key={idx}
              className="relative group rounded-xl overflow-hidden border border-gray-200 aspect-square"
            >
              <img
                src={url}
                alt="preview"
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => removeImage(idx)}
                className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X className="h-4 w-4" />
              </button>
              {idx === 0 && (
                <span className="absolute bottom-0 left-0 right-0 bg-black/60 text-white text-[10px] text-center py-1 font-bold">
                  Primary
                </span>
              )}
            </div>
          ))}
        </div>
      )}
      <div className="flex justify-end pt-4 border-t border-gray-100">
        <button
          type="button"
          onClick={handleUploadImages}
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
    </div>
  );
}