import API from "../../../services/API";
import { API_ENDPOINTS } from "../../../utils/ApiEndPoint";
// import toast from "react-hot-toast";

export const fetchContact = async (page, limit = "8") => {
  try {
    const response = await API.get(API_ENDPOINTS.CONTACT.GET_All_CONTACT, {
      params: { page, limit },
    });

    // if (response.status === 200) {
    return response;
    // }
  } catch (error) {}
};

export const fetchSingleContactById = async (id) => {
  try {
    await API.get(API_ENDPOINTS.CONTACT.GET_BY_ID(id));
    if (response.status === 200) {
      return response.data;
    }
  } catch (error) {}
};

// export const deleteContact = async (id) => {
//   try {
//     const response = await API.delete(API_ENDPOINTS.CONTACT.DELETE(id));
//   } catch (error) {
//
//   }
// };
