// Axios Public Instance
import Axios from "axios";

// Create an axios instance with your baseURL
const axiosPublic = Axios.create({
  baseURL: "https://admin.macdomail.com/api/v1/",
  timeout: 10000, // Set a timeout for requests
});

export default axiosPublic;
