import API from "./API";
import { API_ENDPOINTS } from "../utils/ApiEndPoint";
export const fetchCourse = async () => {
  try {
    const response = await API.get(API_ENDPOINTS.COURSE.GET_ALL_COURSE);
    return response;
  } catch (error) {
    console.log(error)
  }
};
