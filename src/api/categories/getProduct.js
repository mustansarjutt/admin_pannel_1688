import api from "../api";
import i18n from "../../i18n";

export const getProduct = async (slug) => {
  try {
    const { data } =  await api.get(`/product/${slug}`, {
      withCredentials: true
    });

    return {
      success: true,
      message: i18n.t('commons.SUCCESS_DEFAULT'),
      data
    };
  } catch (err) {
    return {
      success: false,
      message: i18n.t('commons.DEFAULT_ERROR'),
      data: null
    };
  }
}