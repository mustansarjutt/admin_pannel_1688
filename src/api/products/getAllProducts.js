import api from "../api";
import i18n from "../../i18n";

export const getAllProducts = async (filters) => {
  try {
    const { data } = await api.get("/product", {
      params: filters,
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