import api from "../api";
import i18n from "../../i18n";

export const toggleStatus = async (id) => {
  try {
    const { data } = await api.patch(`/category/${id}/toggle-status`, {}, {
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