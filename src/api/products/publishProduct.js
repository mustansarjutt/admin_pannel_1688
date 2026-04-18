import api from "../api";
import i18n from "../../i18n";

export const publishProduct = async (id) => {
  try {
    const { data } = await api.patch(`/product/${id}/publish`, {}, {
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
      success: false,
      data: null
    };
  }
}