import api from "../api";
import i18n from "../../i18n";

export const uploadImages = async (id, payload) => {
  try {
    const { data } = await api.post(`/product/${id}/images`, payload, {
      headers: {
        "Content-Type": "multipart/form-data"
      },
      withCredentials: true
    });

    return {
      message: data?.message || i18n.t('commons.SUCCESS_DEFAULT'),
      success: true,
      data
    };
  } catch (err) {
    return {
      message: err?.response?.data?.message || i18n.t('commons.DEFAULT_ERROR'),
      success: false
    };
  }
}