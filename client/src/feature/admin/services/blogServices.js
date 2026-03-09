import toast from "react-hot-toast";
import API from "../../../services/API";
import { API_ENDPOINTS } from "../../../utils/ApiEndPoint";

export const createBlog = async (formData) => {
  try {
    const response = await API.post(API_ENDPOINTS.BLOG.CREATE, formData, {
          headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    if (response.status === 201) {
      toast.success(response.data.message);
      return response.data;
    }
  } catch (error) {
    console.log(error);
  }
};

export const fetchBlog = async (page, limit = "8") => {
  try {
    const response = await API.get(API_ENDPOINTS.BLOG.GET_All_BLOG, {
      params: {
        page,
        limit,
      },
    });
    if (response.status === 200) {
      return response;
    }
  } catch (error) {
    console.error(error);
  }
};

export const fetchSingleBlog = async (url) => {
  try {
    const response = await API.get(API_ENDPOINTS.BLOG.GET_BY_URL(url));
    if (response.status === 200) {
      return response.data;
    }
  } catch (error) {}
};

export const fetchSingleBlogById = async (id) => {
  try {
    const response = await API.get(API_ENDPOINTS.BLOG.GET_BY_ID(id));
    if (response.status === 200) {
      return response.data;
    }
  } catch (error) {}
};

export const deleteBlog = async (id) => {
  try {
    const response = await API.delete(API_ENDPOINTS.BLOG.DELETE(id));
    if (response.status === 200) {
      toast.success(response.data.message);
    }
  } catch (error) {}
};

export const updateBlog = async (id, formData) => {
  try {
    const response = await API.put(API_ENDPOINTS.BLOG.UPDATE(id), formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    if (response.status === 200) {
      toast.success(response.data.message);
    }
  } catch (error) {}
};
