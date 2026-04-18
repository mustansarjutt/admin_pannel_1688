import api from "../api";
import i18n from "../../i18n";

export const updateCategory = async (id, payload) => {
  try {
    const { data } = await api.patch(`/category/${id}/update`, payload, {
      withCredentials: true
    });

    return {
      success: true,
      message: data?.message || i18n.t('commons.SUCCESS_DEFAULT')
    };
  } catch (err) {
    return {
      success: false,
      message: err?.response?.data?.message || i18n.t('commons.DEFAULT_ERROR')
    };
  }
}