import axios, { AxiosError, type AxiosRequestConfig } from "axios";
import { HTTP_STATUS } from "../../Constants";
import { getToken } from "../../Utils";
import { ShowNotification } from "../../Attribute/Notification/ToastNotification";
import { ErrorMessage } from "../../Attribute/Notification/ErrorMessage";

export async function Post<TInput, TResponse>(url: string, data?: TInput, isToken: boolean = true): Promise<TResponse> {
  const authToken = getToken();
  const isFormData = typeof FormData !== "undefined" && data instanceof FormData;
  const BASE_URL = import.meta.env.VITE_API_BASE_URL || "";

  const config: AxiosRequestConfig = {
    method: "POST",
    url: BASE_URL + url,
    headers: {
      ...(isToken && authToken ? { Authorization: `Bearer ${authToken}` } : {}),
      ...(isFormData ? {} : { "Content-Type": "application/json" }),
    },
    data,
  };

  try {
    const response = await axios<TResponse>(config);
    const resData = response.data;

    if (response.status === HTTP_STATUS.CREATED || response.status === HTTP_STATUS.OK) {
      if ((resData as any)?.message) {
        ShowNotification((resData as any).message, "success");
      }
      return resData;
    } else {
      return resData;
    }
  } catch (error) {
    const msg = ErrorMessage(error);
    ShowNotification(msg, "error");
    throw error;
  }
}
