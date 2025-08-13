import cmsAxios, { createNewToken } from "../cmsAxios";

class CMSService {
  constructor() {
    this.isTokenInitialized = false;
  }

  // Initialize token if not already done
  async initializeToken() {
    if (!this.isTokenInitialized) {
      try {
        await createNewToken();
        this.isTokenInitialized = true;
      } catch (error) {
        console.error("Failed to initialize token:", error);
        throw error;
      }
    }
  }

  // Get website content with automatic token handling
  async getWebsiteContent() {
    try {
      // Ensure token is created first
      await this.initializeToken();

      const response = await cmsAxios.post("/get_website_content");
      return response.data;
    } catch (error) {
      console.error("Error fetching website content:", error);

      // If token is invalid, try to create a new one and retry
      if (error.response?.status === 401) {
        try {
          this.isTokenInitialized = false;
          await this.initializeToken();
          const retryResponse = await cmsAxios.post("/get_website_content");
          return retryResponse.data;
          console.log("retryResponse.data", retryResponse.data);
        } catch (retryError) {
          console.error("Retry failed:", retryError);
          throw retryError;
        }
      }

      throw error;
    }
  }

  // Manual token creation (if needed)
  async refreshToken() {
    try {
      const result = await createNewToken();
      this.isTokenInitialized = true;
      return result;
    } catch (error) {
      console.error("Error refreshing token:", error);
      throw error;
    }
  }
}

// Export singleton instance
const cmsService = new CMSService();
export default cmsService;
