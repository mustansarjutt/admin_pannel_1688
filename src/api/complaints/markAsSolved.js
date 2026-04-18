import api from "../api";
import i18n from "../../i18n";

export const markAsSolved = async (complaintId, payload) => {
  try {
    const { data } = await api.patch(`/complaint/${complaintId}/mark-solved`, payload, {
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