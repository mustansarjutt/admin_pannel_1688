import api from "../api";
import i18n from "../../i18n";

export const toggleProductStatus = async (productId) => {
  try {
    const { data } = await api.patch(`/product/${productId}/toggle-status`, {}, {
      withCredentials: true
    });

    return {
      message: data?.message || i18n.t('commons.DEFAULT_ERROR'),
      success: true
    };
  } catch (err) {
    return {
      message: err?.response?.data?.message || i18n.t('commons.DEFAULT_ERROR'),
      success: false
    };
  }
}