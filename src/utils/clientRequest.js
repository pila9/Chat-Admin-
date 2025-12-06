import axios from "axios";
import { MessageBox, Message } from "element-ui";
import store from "@/store";
import { getToken } from "@/utils/auth";
import MD5 from "crypto-js/md5";
import i18n from "@/lang";

const API_URL = process.env.VUE_APP_BASE_API;
const SECRET_ACCESS_KEY = process.env.VUE_APP_SECRET_KEY;

const getPathWithoutQuery = (url) => {
  const relative = url.replace(API_URL, "") || "/";
  const path = relative.split("?")[0];

  const parts = path.split("/").filter(Boolean);
  if (parts.length > 1 && /^\d+$/.test(parts[parts.length - 1])) {
    parts.pop();
  }

  return `/${parts.join("/")}`;
};

const generateSignatureHeaders = (url) => {
  const timestamp = Math.floor(Date.now() / 1000);
  const nonce = Math.floor(1000000000 + Math.random() * 9000000000).toString();

  const path = getPathWithoutQuery(url);
  const signatureBase = nonce + path + SECRET_ACCESS_KEY + timestamp;
  const signature = MD5(signatureBase).toString().toUpperCase();

  return {
    Signature: signature,
    Timestamp: timestamp,
    Nonce: nonce,
  };
};

const service = axios.create({
  baseURL: API_URL,
  timeout: 5000,
});

// request interceptor
service.interceptors.request.use(
  (config) => {
    const rawData = localStorage.getItem("banker_wallet_data");
    let safeDataString = "{}";
    if (rawData && rawData !== 'undefined') {
      safeDataString = rawData;
    }

    const storedData = JSON.parse(safeDataString);
    const headers = {
      Authorization: "Bearer " + (storedData?.token || ""),
    };
    const signatureHeaders = generateSignatureHeaders(config.url || "");
    Object.assign(headers, signatureHeaders);

    config.headers = {
      ...config.headers,
      ...headers,
    };

    return config;
  },
  (error) => {
    console.log("Request Error:", error);
    return Promise.reject(error);
  }
);

// response interceptor
service.interceptors.response.use(
  (response) => {
    const res = response.data;
    if (res.code === 0) {
      return res;
    }
    console.log("pass but error ");
    if (res.code === -1) {
      Message({
        message: i18n.t(res.msg) || "Operation failed",
        type: "error",
        duration: 5 * 1000,
      });
      return Promise.reject(res.msg || "Operation failed");
    }

    if (res.code === 401 || res.status === -401 || res.status === -402) {
      //  store.dispatch('user/resetToken').then(() => {
      //     location.reload()
      //   })
      localStorage.removeItem("banker_wallet_data");
      location.reload();
      const message = response?.data.message || "Token expired or invalid";
      return Promise.reject(new Error(message));
    }

    if (res.code === 403) {
      const message =
        res?.msg ||
        "Request forbidden - Signature verification failed or illegal source";
      Message({
        message,
        type: "error",
        duration: 5 * 1000,
      });
      return Promise.reject(new Error(message));
    }

    return res;
  },
  (error) => {
    if (error.response) {
      console.error(error.response);
      const { status, data } = error.response;
      console.log("error:", error);
      if (status === 401 || status === -401) {
        return Promise.reject(error);
      }

      if (status === 403) {
        const message =
          data?.msg ||
          "Request forbidden - Signature verification failed or illegal source";
        Message({
          message,
          type: "error",
          duration: 5 * 1000,
        });
        return Promise.reject(error);
      }
    }

    const message = error.message || "Network Error";
    Message({
      message,
      type: "error",
      duration: 5 * 1000,
    });
    return Promise.reject(error);
  }
);

export default service;
