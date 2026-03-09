import API from "./API";
import { API_ENDPOINTS } from "../utils/ApiEndPoint";
import toast from "react-hot-toast";

export const userLogin = async (user, navigate, isAuthorize, location) => {
  try {
    const response = await API.post(API_ENDPOINTS.AUTH_USER.LOGIN, user, {
      withCredentials: true,
    });
    console.log("login response", response.data.user);
    if (response.status === 200) {
      toast.success(response.data.message);
      localStorage.setItem("auth",response.data.user.role)
      navigate("/admin/dashboard");
      // return response.data;
    }
  } catch (error) {
    console.log(error);
    if (error.response.status === 404) {
      toast.error(error.response.data.message);
    }

    if (error.response.status === 401) {
      toast.error(error.response.data.message);
    }

    if (error.response.status === 500) {
      toast.error(error.response.data.message);
    }
  }
};

export const userLogout = async (navigate) => {
  try {
    const response = await API.post(
      API_ENDPOINTS.AUTH_USER.LOGOUT,
      {},
      {
        withCredentials: true, // ✅ Required to send authentication cookies
      }
    );
    if (response.status === 200) {
      toast.success(response.data.message);
      navigate("/admin/login");

      return response.data;
    }
  } catch (error) {
    console.log(error);
  }
};

export const userForgotPassword = async (user) => {
  try {
    const response = await API.post(
      API_ENDPOINTS.AUTH_USER.FORGOT_PASSWORD,
      user
    );

    if (response.status === 200) {
      toast.success(response.data.message);
      return response.data;
    }
  } catch (error) {
    console.log(error);
  }
};

export const userResetPassword = async (user, id, token, navigate) => {
  // console.log(id, token);
  try {
    const response = await API.post(
      API_ENDPOINTS.AUTH_USER.RESET_PASSWORD(id, token),
      user
    );

    if (response.status === 200) {
      toast.success(response.data.message);
      navigate("/admin/login");
      return response.data;
    }
  } catch (error) {
    console.log(error);
  }
};

export const userAuthorization = async () => {
  try {
    const response = await API.post(
      API_ENDPOINTS.AUTH_USER.AUTHORIZATION,
      {},
      {
        withCredentials: true, // Ensure cookies are sent if needed
      }
    );

    if (response.status === 200) {
      // toast.success(response.data.message);
      return response.data;
    }
  } catch (error) {
    console.log(error);
  }
};
