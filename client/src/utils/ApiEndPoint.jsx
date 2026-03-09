// API endpoint configurations
//Centralizes API endpoint configurations to avoid hardcoding URLs throughout the app.

export const API_ENDPOINTS = {
  AUTH_USER: {
    LOGIN: "/login", //user login
    LOGOUT: "/logout",
    GET_USER: "/user",
    UPDATE_USER: (id) => `/user/${id}`,
    FORGOT_PASSWORD: "/forgot-password", // forgot password request
    RESET_PASSWORD: (id, token) => `/reset-password/${id}/${token}`, //Reset password with ID and token
    AUTHORIZATION: "/user-authorization", //Validate user authorization
  },
  BLOG: {
    CREATE: "/blog", // create a new blog
    DELETE: (id) => `/blog/${id}`, //Delete blog by ID
    UPDATE: (id) => `/blog/${id}`, //Update blog by ID
    GET_All_BLOG: "/blog", //fetch all Blog
    GET_ALL_BLOG_BY_SEARCH: "/blog-search",
    GET_BY_ID: (id) => `/blog/${id}`, //fetch Blog by ID
    GET_BY_PAGINATION: "/pagination-blog",
    GET_BY_URL: (url) => `/blog-url/${url}`,
  },

    NEWS_EVENT: {
    CREATE: "/news-event", // 
    DELETE: (id) => `/news-event/${id}`, 
    UPDATE: (id) => `/news-event/${id}`, 
    GET_All_NEWS_EVENT: "/news-event", 
    GET_BY_ID: (id) => `/news-event/${id}`,
  },
  COURSE: {
    CREATE: "/course", //create a new course
    DELETE: (id) => `/course/${id}`,
    UPDATE: (id) => `/course/${id}`,
    GET_ALL_COURSE: "/all-course",
    GET_BY_ID: (id) => `/course/${id}`,
    GET_BY_URL: (url) => `/course-url/${url}`,
  },

  STUDENT: {
    CREATE: "/student",
    DELETE: (id) => `/student/${id}`,
    GETL_ALL_STUDENT: "/student",
    GET_BY_ID: (id) => `/student/${id}`,
  },
  PICTURE: {
    CREATE: "/picture",
    DELETE: (id) => `/picture/${id}`,
    UPDATE: (id) => `/picture/${id}`,
    GET_ALL_PICTURE: "/picture",
    GET_BY_ID: (id) => `/picture/${id}`,
  },
  TESTIMONIAL: {
    CREATE: "/testimonial",
    DELETE: (id) => `/testimonial/${id}`,
    UPDATE: (id) => `/testimonial/${id}`,
    GETL_ALL_TESTIMONIAL: "/testimonial",
    GET_BY_ID: (id) => `/testimonial/${id}`,
  },
  CONTACT: {
    CREATE: "/contact",
    DELETE: (id) => `/contact/${id}`,
    GET_All_CONTACT: "/contact",
    GET_BY_ID: (id) => `/contact/${id}`,
  },
};
