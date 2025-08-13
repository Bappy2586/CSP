import Axios from "axios";

// Create CMS axios instance
const cmsAxios = Axios.create({
  baseURL: process.env.NEXT_PUBLIC_CMS_API_BASE,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

// Helper function to set cookie
const setCookie = (name, value, days = 1) => {
  const expires = new Date();
  expires.setTime(expires.getTime() + days * 24 * 60 * 60 * 1000);
  document.cookie = `${name}=${value};expires=${expires.toUTCString()};path=/;SameSite=Lax`;
};

// Helper function to get cookie
const getCookie = (name) => {
  const nameEQ = name + "=";
  const ca = document.cookie.split(";");
  for (let i = 0; i < ca.length; i++) {
    let c = ca[i];
    while (c.charAt(0) === " ") c = c.substring(1, c.length);
    if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
  }
  return null;
};

// Helper function to delete cookie
const deleteCookie = (name) => {
  document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/`;
};

// Request interceptor to add token
cmsAxios.interceptors.request.use(
  (config) => {
    if (!config.url.includes("create_new_token")) {
      const token = getCookie("cms_access_token");
      if (token) {
        config.headers["Authorization"] = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor to handle token expiration
cmsAxios.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      try {
        deleteCookie("cms_access_token");
        await createNewToken();

        // Retry the original request
        const retryConfig = { ...error.config };
        delete retryConfig.headers["Authorization"];
        return cmsAxios.request(retryConfig);
      } catch (tokenError) {
        console.error("Failed to refresh token:", tokenError);
      }
    }
    return Promise.reject(error);
  }
);

// Function to create new token
export const createNewToken = async () => {
  try {
    const response = await cmsAxios.post(
      "/create_new_token",
      {},
      {
        headers: {
          "api-key": process.env.NEXT_PUBLIC_API_KEY,
        },
      }
    );

    const tokenData = response.data;
    console.log("Token data:", tokenData);
    const accessToken =
      tokenData.access_token ||
      tokenData.token ||
      tokenData.accessToken ||
      tokenData;

    if (accessToken) {
      setCookie("cms_access_token", accessToken, 1);
    }

    return response.data;
  } catch (error) {
    console.error("Error creating token:", error);
    throw error;
  }
};

// Function to check if token exists
export const hasValidToken = () => {
  return !!getCookie("cms_access_token");
};

// Function to get current token
export const getCurrentToken = () => {
  return getCookie("cms_access_token");
};

// Function to clear token
export const clearToken = () => {
  deleteCookie("cms_access_token");
};

export default cmsAxios;
