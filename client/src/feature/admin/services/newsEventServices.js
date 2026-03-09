import toast from "react-hot-toast";
import API from "../../../services/API";
import { API_ENDPOINTS } from "../../../utils/ApiEndPoint";

export const createNewsEvent = async (formData) => {
  try {
    const response = await API.post(API_ENDPOINTS.NEWS_EVENT.CREATE, formData, {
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

export const fetchNewsEvent = async (page, limit = "8") => {
  try {
    const response = await API.get(API_ENDPOINTS.NEWS_EVENT.GET_All_NEWS_EVENT, {
      params:{
        page, limit
      }
    });
    if (response.status === 200) {
      return response.data;
    }
  } catch (error) {
    console.error(error);
  }
};

export const fetchSingleNewsEventById = async (id) => {
  try {
    const response = await API.get(API_ENDPOINTS.NEWS_EVENT.GET_BY_ID(id));
    if (response.status === 200) {
      return response.data;
    }
  } catch (error) {
    console.log(error);
  }
};

export const deleteNewsEvent = async (id) => {
  try {
    const response = await API.delete(API_ENDPOINTS.NEWS_EVENT.DELETE(id));
    if (response.status === 200) {
      toast.success(response.data.message);
    }
  } catch (error) {
    console.log(error);
  }
};

export const updateNewsEvent = async (id, formData) => {
  try {
    const response = await API.put(
      API_ENDPOINTS.NEWS_EVENT.UPDATE(id),
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    if (response.status === 200) {
      toast.success(response.data.message);
    }
  } catch (error) {
    console.log(error);
  }
};
