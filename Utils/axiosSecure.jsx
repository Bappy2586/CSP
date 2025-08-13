// Axios instance for making secure API requests
import Axios from "axios";

// Create an axios instance with your baseURL
const axiosSecure = Axios.create({
  baseURL: "https://admin.macdomail.com/api/v1/",
  // timeout: 10000, // Set a timeout for requests
});
// Automatically attach token to every request
// axiosSecure.interceptors.request.use(
//   (config) => {
// Get the token from localStorage
//     const token = localStorage.getItem("accessToken");
//     if (token) {
// If token exists, set it in the Authorization header
//       config.headers.Authorization = `Bearer ${token}`;
//     }
//     return config;
//   },
//   (error) => {
// Handle request error
//     return Promise.reject(error);
//   }
// );

// export
export default axiosSecure;
