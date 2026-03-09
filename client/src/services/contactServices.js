import API from "./API";
import { API_ENDPOINTS } from "../utils/ApiEndPoint";
import toast from "react-hot-toast";

export const createContact = async (contact) => {
  try {
    const response = await API.post(API_ENDPOINTS.CONTACT.CREATE, contact);
    if (response.status === 201) {
      toast.success(response.data.message);
      return response.data;
    }
    return response;
  } catch (error) {
    if (error.response.status === 400) {
      toast.error(error.response.data.message);
    }
  }
};
