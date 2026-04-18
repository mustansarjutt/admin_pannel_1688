import api from "../api";
import i18n from "../../i18n";

export const getAllCategories = async (page, limit, search, isActive) => {
  try {
    const params = {
      ...(page !== undefined && { page }),
      ...(limit !== undefined && { limit }),
      ...(search !== undefined && { search }),
      ...(isActive !== undefined && { isActive })
    };

    const { data } = await api.get("/category", {
      withCredentials: true,
      params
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