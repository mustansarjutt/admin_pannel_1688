import api from "../api";
import i18n from "../../i18n";

export const updateProductImage = async (id, formData) => {
  try {
    const { data } = await api.patch(`/product/update-images/${id}`, formData, {
      headers: {
        "Content-Type": "mulipart/form-data"
      },
      withCredentials: true
    });

    return {
      message: data?.message || i18n.t('commons.SUCCESS_DEFAULT'),
      success: true,
      data: data
    };
  } catch (err) {
    return {
      message: err?.response?.data?.message || i18n.t('commons.DEFAULT_ERROR'),
      success: false,
      data: null
    };
  }
}