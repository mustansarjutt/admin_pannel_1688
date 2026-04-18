import api from "../api";
import i18n from "../../i18n";

export const signInVerification = async (payload) => {
  try {
    const { data } = await api.post("/auth/admin/sign-in-verification", payload, {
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