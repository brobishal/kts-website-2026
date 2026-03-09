import API from "../../../services/API";
import { API_ENDPOINTS } from "../../../utils/ApiEndPoint";
import toast from "react-hot-toast";

export const createTestimonial = async (testimonial) => {
  try {
    const response = await API.post(
      API_ENDPOINTS.TESTIMONIAL.CREATE,
      testimonial
    );
    if (response.status === 201) {
      toast.success(response.data.message);
      return response.data;
    }
  } catch (error) {}
};

export const fetchTestimonial = async (page, limit = "3") => {
  try {
    const response = await API.get(
      API_ENDPOINTS.TESTIMONIAL.GETL_ALL_TESTIMONIAL,
      {
        params: {
          page,
          limit,
        },
      }
    );

    if (response.status === 200) {
      return response;
    }
  } catch (error) {}
};

export const deleteTestimonial = async (id) => {
  try {
    const response = await API.delete(API_ENDPOINTS.TESTIMONIAL.DELETE(id));
    if (response.status === 200) {
      toast.success(response.data.message);
    }
  } catch (error) {}
};

export const updateTestimonial = async (id, testimonial) => {
  try {
    const response = await API.put(
      API_ENDPOINTS.TESTIMONIAL.UPDATE(id),
      testimonial
    );
    if (response.status === 200) {
      toast.success(response.data.message);
    }
  } catch (error) {}
};

export const fetchSingleTestimonialById = async (id) => {
  try {
    const response = await API.get(API_ENDPOINTS.TESTIMONIAL.GET_BY_ID(id));
    if (response.status === 200) {
      return response.data;
    }
  } catch (error) {}
};
