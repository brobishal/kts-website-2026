import { MdDashboard } from "react-icons/md";
import { ImBooks } from "react-icons/im";
import { FaBlog } from "react-icons/fa";
import { FaUser } from "react-icons/fa";
import { BiSolidContact } from "react-icons/bi";
import { FaImage } from "react-icons/fa";
import { MdArticle } from "react-icons/md";

import { MdRateReview } from "react-icons/md";

export const sidebarData = [
  {
    icon: <MdDashboard />,
    title: "Dashboard",
    url: "/admin/dashboard",
  },
  // {
  //   icon: <ImBooks />,
  //   title: "Courses",
  //   url: "/admin/courses",
  // },
  {
    icon: <FaBlog />,
    title: "Blogs",
    url: "/admin/blogs/",
  },

    {
    icon: <MdArticle />,
    title: "News & Event",
    url: "/admin/news-event/",
  },
  {
    icon: <MdRateReview />,
    title: "Testimonials",
    url: "/admin/testimonials",
  },

  {
    icon: <FaImage />,
    title: "Pictures",
    url: "/admin/pictures",
  },

  {
    icon: <FaUser />,
    title: "Students",
    url: "/admin/students",
  },

  {
    icon: <BiSolidContact />,
    title: "Contact",
    url: "/admin/contact",
  },
];

// //singularMappings
// export const singularMap = {
//   Courses: "course",
//   Blogs: "blog",
//   Users: "user",
// };

export const titleHeaderData = [
  {
    title: "Contact",
  },
];

//contactTabledata
export const contactTableData = [
  "S.N",
  "Name",
  "Email",
  "Phone",
  "Subject",
  "Date",
  "Actions",
];

//blogTableData
export const blogTableData = ["S.N", "Title", "Image","Date", "Actions"];

export const pictureTableData = ["S.N", "image", "actions"];


//courseTableData
export const courseTableData = ["S.N", "Title", "category", "image", "actions"];

//Student Table Data
export const studentTableData = [
  "S.N",
  "Name",
  "Email",
  "Phone",
  "Course",
  "Address",
  "Date",
  "actions",
];

//testimonial Table Data
export const testimonialTableData = ["S.N", "Video", "actions"];



export const newsEventTableData = ["S.N", "Title", "Image","Date", "Actions"];

