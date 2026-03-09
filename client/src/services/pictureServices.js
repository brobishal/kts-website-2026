import toast from "react-hot-toast";
import API from "./API";
import { API_ENDPOINTS } from "../utils/ApiEndPoint";

export const createPicture = async (formData) => {
  try {
    const response = await API.post(API_ENDPOINTS.PICTURE.CREATE, formData);
    if (response.status === 201) {
      toast.success(response.data.message);
      return response.data;
    }
  } catch (error) {
    console.log(error);
  }
};

export const fetchPicture = async (page, limit = "8") => {
  try {
    const response = await API.get(API_ENDPOINTS.PICTURE.GET_ALL_PICTURE, {
      params: {
        page,
        limit,
      },
    });

    if (response.status === 200) {
      return response;
    }
  } catch (error) {
    console.log(error);
  }
};

export const fetchSinglePictureById = async (id) => {
  try {
    const response = await API.get(API_ENDPOINTS.PICTURE.GET_BY_ID(id));
    if (response.status === 200) {
      return response.data;
    }
  } catch (error) {
    console.log(error);
  }
};

export const deletePicture = async (id) => {
  try {
    const response = await API.delete(API_ENDPOINTS.PICTURE.DELETE(id));
    if (response.status === 200) {
      toast.message(response.data.message);
    }
  } catch (error) {
    console.log(error);
  }
};

export const updatePicture = async (id, formData) => {
  console.log(formData);
  try {
    const response = await API.put(API_ENDPOINTS.PICTURE.UPDATE(id), formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    if (response.status === 200) {
      toast.success(response.data.message);
    }
  } catch (error) {
    console.log(error);
  }
};
