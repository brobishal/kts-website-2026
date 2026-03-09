import { API_ENDPOINTS } from "../utils/ApiEndPoint";
import API from "./API";

export const fetchBlog = async (page, limit = "2") => {
  try {
    const response = await API.get(API_ENDPOINTS.BLOG.GET_All_BLOG, {
      params: { page, limit },
    });
    if (response.status === 200) {
      return response;
    }
  } catch (error) {
    console.log(error);
  }
};

export const fetchBlogBySearch = async (query, page, limit = "6") => {
  console.log(query);

  try {
    const response = await API.get(API_ENDPOINTS.BLOG.GET_ALL_BLOG_BY_SEARCH, {
      params: { query, page, limit },
    });
    console.log(response);

    if (response.status === 200) {
      return response;
    }
  } catch (error) {
    console.log(error);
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

