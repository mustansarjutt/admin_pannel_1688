import api from "../api";
import i18n from "../../i18n";

export const addVariants = async (id, payload) => {
  try {
    const { data } = await api.post(`/product/${id}/variants`, { variants: payload }, {
      withCredentials: true
    });

    return {
      message: data?.message || i18n.t('commons.SUCCESS_DEFAULT'),
      success: true
    };
  } catch (err) {
    return {
      message: err?.response?.data?.message || i18n.t('commons.DEFAULT_ERROR'),
      success: false
    };
  }
}