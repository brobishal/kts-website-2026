import API from "./API";
import { API_ENDPOINTS } from "../utils/ApiEndPoint";
import toast from "react-hot-toast";

export const createStudent = async (student) => {
  try {
    const response = await API.post(API_ENDPOINTS.STUDENT.CREATE, student);

    if (response.status === 201) {
      toast.success(response.data.message);
      return response.data;
    }
  } catch (error) {
    console.error(error);
    if (error.response.status === 400) {
      toast.error(error.response.data.error[0].msg);
    }
  }
};

// };
