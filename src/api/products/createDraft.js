import api from "../api";
import i18n from "../../i18n";

export const createDraft = async (payload) => {
  try {
    const { data } = await api.post("/product/draft", payload, {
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