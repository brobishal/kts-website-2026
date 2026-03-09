import API from "../../../services/API";
import { API_ENDPOINTS } from "../../../utils/ApiEndPoint";
import toast from "react-hot-toast";

export const createCourse = async (formData) => {
  try {
    const response = await API.post(API_ENDPOINTS.COURSE.CREATE, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    if (response.status === 201) {
      toast.success(response.data.message);
      return response.data;
    }
  } catch (error) {
    console.error(error);
    toast.error("Failed to create course");
  }
};

export const fetchCourse = async (page, limit = "8") => {
  try {
    const response = await API.get(API_ENDPOINTS.COURSE.GET_ALL_COURSE, {
      params: {
        page: page,
        limit: limit,
      },
    });
    if (response.status === 200) {
      return response;
    }
  } catch (error) {
    console.error(error);
  }
};

export const fetchSingleCourse = async (url) => {
  try {
    const response = await API.get(API_ENDPOINTS.COURSE.GET_BY_URL(url));

    if (response.status === 200) {
      return response.data; // Return the course data
    }
  } catch (error) {}
};

export const fetchSingleCourseById = async (id) => {
  try {
    const response = await API.get(API_ENDPOINTS.COURSE.GET_BY_ID(id));
    if (response.status === 200) {
      return response.data; // Return the course data
    }
  } catch (error) {}
};

export const deleteCourse = async (id) => {
  try {
    const response = await API.delete(API_ENDPOINTS.COURSE.DELETE(id));
    if (response.status === 200) {
      toast.success(response.data.message);
    }
  } catch (error) {}
};

export const deleteContact = async (id) => {
  try {
    const response = await API.delete(API_ENDPOINTS.CONTACT.DELETE(id));
    if (response.status === 200) {
      toast.success(response.data.message);
    }
  } catch (error) {}
};

export const updateCourse = async (id, formData) => {
  try {
    const response = await API.put(API_ENDPOINTS.COURSE.UPDATE(id), formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    if (response.status === 200) {
      toast.success(response.data.message);
    }
  } catch (error) {}
};
