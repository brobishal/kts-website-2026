import { API_ENDPOINTS } from "../utils/ApiEndPoint";
import API from "./API";

export const fetchNewsEvent = async (page, limit = "6") => {
  try {
    const response = await API.get(API_ENDPOINTS.NEWS_EVENT.GET_All_NEWS_EVENT, {
      params: { page, limit },
    });
    if (response.status === 200) {
      return response.data;
    }
  } catch (error) {
    console.log(error);
  }
};


