import api from "../api";
import i18n from "../../i18n";

export const getAllComplaints = async (page, limit, status) => {
  try {
    const params = {
      ...(page !== undefined && { page }),
      ...(limit !== undefined && { limit }),
      ...(status !== undefined && { status })
    };
    const { data } = await api.get("/complaint/all", {
      withCredentials: true,
      params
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