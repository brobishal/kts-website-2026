import API from "../../../services/API";
import { API_ENDPOINTS } from "../../../utils/ApiEndPoint";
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
    toast.error("Failed to create student");
  }
};

export const fetchStudent = async (page, limit = "8") => {
  try {
    const response = await API.get(API_ENDPOINTS.STUDENT.GETL_ALL_STUDENT, {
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

// export const fetchSingleStudentById = async (id) => {
//   try {
//     const response = await API.get(API_ENDPOINTS.STUDENT.GET_BY_ID(id));
//     if (response.status === 200) {
//       return response.data; // Return the course data
//     }
//   } catch (error) {
//
//   }
// };

export const deleteStudent = async (id) => {
  try {
    const response = await API.delete(API_ENDPOINTS.STUDENT.DELETE(id));
    if (response.status === 200) {
      toast.success(response.data.message);
    }
  } catch (error) {}
};

// export const updateCourse = async (id, formData) => {
//   try {
//     const response = await API.put(API_ENDPOINTS.COURSE.UPDATE(id), formData, {
//       headers: {
//         "Content-Type": "multipart/form-data",
//       },
//     });
//     if (response.status === 200) {
//       toast.success(response.data.message);
//     }
//   } catch (error) {
//
//   }
// };
