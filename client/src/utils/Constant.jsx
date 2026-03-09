import {
  FaPhone,
  FaLinkedin,
  FaYoutube,
  FaInstagram,
  FaFacebookF,
} from "react-icons/fa";
// import bakery from "../assets/images/courses/bakery.jpg";
// import barista from "../assets/images/courses/barista.jpg";
import careGiver from "../assets/images/courses/caregiver.jpeg";
// import cook from "../assets/images/courses/cook.jpg";
// import housekeeping from "../assets/images/courses/housekeeping.jpg";

//hospitality images
// import barista from "../assets/images/Courses/caregiver/hospitality/barista.png";
import commercialCookAndBaker from "../assets/images/Courses/caregiver/hospitality/Commercial Cook And Baker.png";
// import bartender from "../assets/images/Courses/caregiver/hospitality/Bartender.png";
import housekeepingCleaner from "../assets/images/Courses/caregiver/hospitality/Housekeeping Cleaner.png";
import waiterWaitress from "../assets/images/Courses/caregiver/hospitality/Waiter Waitress.png";
import age2 from "../assets/images/Courses/caregiver/age2.png";

import hospitalityimg from "../assets/images/Courses/hospitality.jpg";
import healthcare from "../assets/images/Courses/healthcare.jpg";

import student from "../assets/images/Tesimonial/student.jpeg";
import blog2 from "../assets/images/Blogs/blog2.jpg";
import blog from "../assets/images/Blogs/blog.jpeg";
import blog3 from "../assets/images/Blogs/blog3.jpg";

import sita from "../assets/images/Teams/sita.jpg";

import individualSupport from "../assets/images/Courses/caregiver/certificate-III-in-individual-support.jpg";
import caregiverAgedCare from "../assets/images/Courses/caregiver/caregiver-aged-care.jpg";
import ageingAndDisability from "../assets/images/Courses/caregiver/ageing-and-disability.jpg";
import caregiver from "../assets/images/Courses/caregiver/caregiver.jpg";
import chandragiri from "../assets/images/Placement-partner/chandragiri.jpg";

import hotelLeHimalaya from "../assets/images/Placement-partner/hotel-le-himalaya.jpg";
import ilaComfort from "../assets/images/Placement-partner/ila-comfort.jpg";
import theLakeSideRetreat from "../assets/images/Placement-partner/the-lake-side-retreat.jpg";

import cookery from "../assets/images/Courses/Cookery/cookery.jpg";
import bartending from "../assets/images/Courses/Bartending/bartending.jpg";
import foodBeverage from "../assets/images/Courses/Food-Beverage/foodBeverage.jpg";
import housekeeping from "../assets/images/Courses/House-keeping/housekeeping.jpg";
import bakery from "../assets/images/Courses/Bakery/bakery.jpg";
import barista from "../assets/images/Courses/Barista/barista.jpg";

import foodPreparation from "../assets/images/Courses/Food-Preparation/foodPreparation.jpg";
// import cookery from "../assets/images/Courses/Cookery/cookery.jpg";
// import caregiver from
export const navItems = [
  // {
  //   label: "Home",
  //   path: "/",
  // },
  {
    label: "Who We Are",
    path: "/who-we-are",
  },
  {
    label: "Courses",
    path: "#",
    submenu: [
      {
        label: "Hospitality",
        path: "/courses/hospitality",
        img: foodPreparation,
        imgAlt: "Cookery Image",
      },
      {
        label: "Healthcare",
        path: "/courses/health-care",
        img: individualSupport,
        imgAlt: "Healthcare Image",
      },

      // Add more submenu items as needed
    ],
  },
  {
    label: "Insights",
    path: "#",
    submenu: [
      { label: "Blogs", path: "/blogs" },
      { label: "Kts in News & Events", path: "/news-event" },
    ],
  },
  {
    label: "Gallery",
    path: "/gallery",
  },

  {
    label: "Student",
    path: "/student",
  },
  // {
  //   label: "Team",
  //   path: "/team",
  // },
  {
    label: "Contact",
    path: "/contact",
  },
];

export const footerItems = [
  {
    label: "Home",
    path: "/",
  },
  {
    label: "Who We Are",
    path: "/who-we-are",
  },
  // {
  //   label: "Courses",
  //   path: "#",
  //   courses: [
  //     { label: "Hospitality", path: "/courses/hospitality" },
  //     { label: "Healthcare", path: "/courses/health-care" },

  //     // Add more submenu items as needed
  //   ],
  // },
  {
    label: "Blogs",
    path: "/blogs",
  },
  {
    label: "Gallery",
    path: "/gallery",
  },
  {
    label: "Student",
    path: "/student",
  },
  // {
  //   label: "Team",
  //   path: "/team",
  // },
  {
    label: "Contact",
    path: "/contact",
  },
];

export const leftCourse = [
  {
    label: "Level 2 Diploma in Food Preparation And Culinary Arts",
    path: "food-preparation-culinary-arts",
  },
  {
    label: "Commercial Cookery",
    path: "cookery",
  },
  {
    label: "Bakery ",
    path: "barista",
  },
  {
    label: "Barista",
    path: "barista",
  },
  {
    label: "Bartending",
    path: "bartending",
  },
  {
    label: "House Keeping",
    path: "housekeeping",
  },
  {
    label: "F&B Service",
    path: "fb-service",
  },
  {
    label: "Front Office Management",
    path: "front-office-management",
  },
];

export const rightCourse = [
  {
    label: "Caregiver/Aged Care",
    path: "care-giver-aged-care",
  },
  {
    label: "Certificate III in Individual Support (Ageing and Disability)",
    path: "individual-support",
  },
];

export const testimonials = [
  {
    imageUrl: "/images/testimonials/bibek.jpg",
    name: "Bibek Maharjan",
    text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Praesentium soluta, repellat repellendus fugiat vel, molestiae expedita magni nobis ratione asperiores reprehenderit tenetur! Reprehenderit, id. Modi nihil quibusdam adipisci laboriosam! Voluptatibus.",
  },
  {
    imageUrl: "/images/testimonials/bibek.jpg",
    name: "Bibek Maharjan",
    rating: 5,
    text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Praesentium soluta, repellat repellendus fugiat vel, molestiae expedita magni nobis ratione asperiores reprehenderit tenetur! Reprehenderit, id. Modi nihil quibusdam adipisci laboriosam! Voluptatibus.",
  },
  {
    imageUrl: "/images/testimonials/bibek.jpg",
    name: "Bibek Maharjan",
    rating: 5,
    text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Praesentium soluta, repellat repellendus fugiat vel, molestiae expedita magni nobis ratione asperiores reprehenderit tenetur! Reprehenderit, id. Modi nihil quibusdam adipisci laboriosam! Voluptatibus.",
  },
];

export const courses = [
  {
    imageUrl: "/images/courses/management.jpg",
    title: "Management",
  },
  {
    imageUrl: "/images/courses/management.jpg",
    title: "Management",
  },
  {
    imageUrl: "/images/courses/management.jpg",
    title: "Management",
  },
];

export const statistics = [
  {
    title: "Alumni",
    value: 1000,
    suffix: "+",
    description: "Graduates",
  },
  {
    title: "Work Placement",
    value: 95,
    suffix: "%",
    description: "Employment Rate",
  },
  {
    title: "Kathmandu Ranking",
    value: 3,
    suffix: "",
    description: "Top Ranked College",
  },
];

export const services = [
  {
    imageUrl: "/images/services/service1.jpg",
    title: "Certificate III",
    description: "lorem ipsum",
  },
  {
    imageUrl: "/images/services/service2.jpg",
    title: "Caregiver",
    description: "lorem ipsum",
  },
  {
    imageUrl: "/images/services/service3.jpg",
    title: "Hospitality courses",
    description: "lorem ipsum",
  },
];

export const gallery = [
  {
    imageUrl: "/images/gallery/gallery1.jpg",
  },
  {
    imageUrl: "/images/gallery/gallery2.jpg",
  },
  {
    imageUrl: "/images/gallery/gallery3.jpg",
  },
];

export const socialMedia = [
  {
    icon: <FaFacebookF />,
    url: "https://www.facebook.com/kathmandutechnicalschool",
  },
  {
    icon: <FaInstagram />,
    url: "https://www.instagram.com/kts.nepal/",
  },
  {
    icon: <FaLinkedin />,
    url: "https://www.linkedin.com/company/kathmandu-technical-school/",
  },
  {
    icon: <FaYoutube />,
    url: "https://www.youtube.com/@kathmandutechnicalschool6948",
  },
];

export const contactForm = [
  {
    label: "Name",
    type: "text",
  },
  {
    label: "Email",
    type: "email",
  },

  {
    label: "Subject",
    type: "text",
  },
  {
    label: "Message",
    type: "textarea",
  },
];

export const footerLinks = [
  {
    title: "Courses",
    links: [
      {
        link: "Bartender",
        url: "/courses",
      },
      {
        link: "Barista",
        url: "/barista",
      },
    ],
  },
];

export const getInTouch = [
  {
    label: "Get In Touch",
    links: [
      {
        icon: <FaPhone />,
        text: "+977 9762782465",
      },
    ],
  },
];

export const ourCourses = [
  {
    course: "Hospitality Management",
    img: foodPreparation,
    description:
      "Learn to lead and manage in hotels, restaurants, and tourism with practical hospitality skills.",
    slug: "hospitality",
  },
  {
    course: "Health Care ",
    img: healthcare,
    description:
      "Train for a career in patient care, aged support, and disability services with hands-on healthcare skills.",
    slug: "health-care",
  },
];

// import bartending from "../assets/images/Gallery/bartending.jpg";
// import course from "../assets/images/Gallery/course.jpeg";
// import gastronomy from "../assets/images/Gallery/gastronomy.jpg";
// import mixology from "../assets/images/Gallery/mixology.jpg";
// import muffin from "../assets/images/Gallery/muffin.jpg";

// export const ourGallery = [
//   {
//     img: bartending,
//   },
//   {
//     img: course,
//   },
//   {
//     img: gastronomy,
//   },
//   {
//     img: mixology,
//   },
//   {
//     img: muffin,
//   },
// ];

export const ourApproach = [
  {
    num: "01",
    title: "Holistic Approach",
    description:
      "We take a comprehensive approach to teaching where our educators address the emotional, social, ethical, and academic needs of students in an enabling learning environment.",
  },
  {
    num: "02",
    title: "Result Oriented",
    description:
      "We provide relevant training which is contextualized and purposely tailored to the learner or community's needs and goals. Our courses ensure skills, competency, and employability.",
  },
  {
    num: "03",
    title: "Inclusivity",
    description:
      "We provide real learning opportunities for groups who have traditionally been excluded. KTS provides an environment where all students feel an extended sense of belonging.",
  },
  {
    num: "04",
    title: "Employer Engaged",
    description:
      "We actively involve potential employers who mentor and directly engage our students through hands-on activities and mentorship in real work environments.",
  },

  {
    num: "05",
    title: "Market Oriented",
    description:
      "Our courses are based on and driven by real-time and future market needs. Every season we introduce courses that are market-, jobs-, and industry-oriented.",
  },
];

export const testimonialsData = [
  {
    name: "Sita Lamsal",
    image: student,
    review: "Lorem ipsum dolor sit amet, consectetur adipisicing elit.",
  },
  {
    name: "Sudeshna Thapa",
    image: student,
    review: "Lorem ipsum dolor sit eamet, consectetur adipisicing elit.",
  },
  {
    name: "Sital Basnet",
    image: student,
    review: "Lorem ipsum dolor sit amet, consectetur adipisicing elit.",
  },
];

export const blogsData = [
  {
    title: "The Importance of Hospitality Training",
    image: blog2,
    date: "Jan 30, 2025",
  },

  {
    title: "Barista Skills for Coffee Enthusiasts",
    image: blog,
    date: "Jan 30, 2025",
  },

  {
    title: "Career Opportunities in Caregiving",
    image: blog3,
    date: "Jan 30, 2025",
  },
];

//courses
export const courseTypes = [
  {
    title: "Caregiver / Aged Care Courses",
    description:
      "Caregiver training is designed to produce competent human resources equipped with knowledge, skills and attitudes related to the caregiving occupation. Certificate III in individual Support course boosts skills in providing personalized care to the elderly in community and residential setting, addressing aging and disability-related needs with high-quality support and compassion.",
  },
  {
    title: "Hospitality Courses",
    description:
      "Step into the world of hospitality, where every detail transforms into a lasting memory. This premier Hospitality Management course is meticulously designed to equip aspiring professionals with the skills, knowledge",
  },
];

// import ageImg from "../assets/images/Courses/IMG_3112 (1).JPG";

// export const ageCardsData = [
//   {
//     // img:
//     title: "Personal Support Workers (PSW)",
//     img: ageImg,
//   },
//   {
//     // title: "age2",
//     title: "Aged Care workers",
//     img: age2,
//   },
//   {
//     // title: "age2",
//     title: "Aged Care workers",
//     img: age2,
//   },
// ];

export const hospitalityCardsData = [
  {
    title: "Commercial Cook And Baker",
    img: commercialCookAndBaker,
    slug: "commercial-cook-and-baker",
  },
  {
    title: "Bartender",
    img: commercialCookAndBaker,
    slug: "bartender",
  },
  {
    title: "Barista",
    img: barista,
    slug: "barista",
  },
  {
    title: "Waiter/ Waitress",
    img: waiterWaitress,
    slug: "waiter-waitress",
  },
  {
    title: "Housekeeping Cleaner",
    img: housekeepingCleaner,
    slug: "housekeeping-cleaner",
  },
  {
    title: "Front Office",
    img: frontOffice,
    slug: "front-office",
  },
];

//gallery section
export const galleryData = [
  {
    img: barista,
    span: "col-span-2",
    row: "row-span-2",
  },

  {
    img: commercialCookAndBaker,
    span: "col-span-1",
    row: "row-span-1",
  },
  {
    img: frontOffice,
    span: "col-span-1",
    row: "row-span-1",
  },
  {
    img: housekeepingCleaner,
    span: "col-span-1",
    row: "row-span-1",
  },
  {
    img: waiterWaitress,
    span: "col-span-1",
    row: "row-span-1",
  },
];

// export const awardData = [
//   {
//     img: award,
//   },
//   {
//     img: award,
//   },
//   {
//     img: award,
//   },
//   {
//     img: award,
//   },
//   {
//     img: award,
//   },
//   {
//     img: award,
//   },
// ];

export const relatedCourse = [
  {
    title: "Barita",
    img: barista,
  },

  {
    title: "Commercial Cook And Baker",
    img: commercialCookAndBaker,
  },
  {
    title: " Front Office",
    img: frontOffice,
  },
];

export const teams = [
  {
    fullname: "Upendra Sharma Ghimire",
    image: sita,
    designation: " Chief Executive Officer",
    briefDescription:
      "trong background in operations and administration, having held key roles at IME Motors ",
  },
  {
    fullname: "Manoj Silwal",
    image: sita,
    designation: "Director of Operations",
    briefDescription:
      "trong background in operations and administration, having held key roles at IME Motors ",
  },
  {
    fullname: "Shiva Balak Chaudhary ",
    image: sita,
    designation: "Programme Coordinator Caregiving ",
    briefDescription:
      "trong background in operations and administration, having held key roles at IME Motors ",
  },
  {
    fullname: "Ajit Kumar Pyakurel",
    image: sita,
    designation: "Programme Coordinator Hospitality",
    briefDescription:
      "trong background in operations and administration, having held key roles at IME Motors ",
  },
  {
    fullname: "Dikshya Sherchan",
    image: sita,
    designation: "Business Development Manager ",
    briefDescription:
      "trong background in operations and administration, having held key roles at IME Motors ",
  },
];

export const coursesDetails = [
  {
    label: "healthCare",
    healthCare: [
      {
        course: "Caregiver / Aged Care Courses",
        img: caregiverAgedCare,
        description:
          "Caregiver training is designed to produce competent human resources equipped with knowledge, skills, and attitudes related to the caregiving occupation.",
      },
      {
        course: "Certificate III in Individual Support (Ageing and Disability)",
        img: individualSupport,
        description:
          "This course boosts skills in providing personalized care to the elderly in community and residential settings, addressing aging and disability-related needs with high-quality support and compassion.",
      },
    ],
  },

  {
    label: "hospitality ",
    healthCare: [
      {
        course: "Caregiver / Aged Care Courses",
        img: caregiverAgedCare,
        description:
          "Caregiver training is designed to produce competent human resources equipped with knowledge, skills, and attitudes related to the caregiving occupation.",
      },
      {
        course: "Certificate III in Individual Support (Ageing and Disability)",
        img: caregiver,
        description:
          "This course boosts skills in providing personalized care to the elderly in community and residential settings, addressing aging and disability-related needs with high-quality support and compassion.",
      },
    ],
  },
];

export const caregiverCourse = [
  {
    title: "Caregiver / Aged Care Courses",
    path: "care-giver-aged-care",
    img: caregiver,
    imgAlt: "Caregiver / Aged Care Courses",
    description:
      "Caregiver training is designed to produce competent human resources equipped with knowledge, skills.",
  },
  {
    title: "Certificate III in Individual Support (Ageing and Disability)",
    path: "individual-support",
    img: ageingAndDisability,
    imgAlt: "Certificate III in Individual Support (Ageing and Disability)",

    description:
      "Certificate III trains students to support the elderly and disabled with personalized care in various settings. ",
  },
];

// export const hospitality = [
//   {
//     title: " Commerical Cookery",
//     path: "",
//     img: caregiverAgedCare,
//     description:
//       "Caregiver training is designed to produce competent human resources equipped with knowledge, skills",
//   },
//   {
//     title: "Bakery",
//     path: "",
//     img: ageingAndDisability,
//     description:
//       "This course boosts skills in providing personalized care to the elderly in community and residential ",
//   },

//   {
//     title: "Barista",
//     path: "",
//     img: ageingAndDisability,
//     description:
//       "This course boosts skills in providing personalized care to the elderly in community and residential ",
//   },
//   {
//     title: "Mixology",
//     path: "",
//     img: ageingAndDisability,
//     description:
//       "This course boosts skills in providing personalized care to the elderly in community and residential ",
//   },
//   {
//     title: "Housekeeping",
//     path: "",
//     img: ageingAndDisability,
//     description:
//       "This course boosts skills in providing personalized care to the elderly in community and residential ",
//   },
//   {
//     title: "F&B Service",
//     path: "",
//     img: ageingAndDisability,
//     description:
//       "This course boosts skills in providing personalized care to the elderly in community and residential ",
//   },
// ];

export const placementPartner = [
  {
    img: chandragiri,
    imgAlt: "Chandragiri Hills Resort, Kathmandu",
    name: "Chandragiri Hills Resort",
  },
  {
    img: hotelLeHimalaya,
    imgAlt: "Hotel Le Himalaya, Kathmandu",
    name: "Hotel Le Himalaya",
  },
  {
    img: theLakeSideRetreat,
    imgAlt: "The Lake Side Retreat, Pokhara",
    name: "The Lake Side Retreat ",
  },
  {
    img: ilaComfort,
    imgAlt: "ILA Comfort Baglung",
    name: "ILA Comfort",
  },
];

import frontOffice from "../assets/images/Courses/Front-Office/frontOffice.jpg";
export const hospitality = [
  {
    title: " Commerical Cookery",
    path: "cookery",
    img: cookery,
    imAlt: "cookery",
    description:
      "A cookery course combining theory and practice to build core skills in cooking, menu planning, and food safety.",
  },
  {
    title: "Bakery",
    path: "bakery",
    img: bakery,
    imAlt: "bakery",

    description:
      "The Bakery Course combines theory and hands-on training to build essential and advanced baking skills with industry insights.",
  },

  {
    title: "Barista",
    path: "barista",
    img: barista,
    imAlt: "barista",

    description:
      "The Barista Course turns coffee lovers into skilled brewers, covering the journey from bean to cup.",
  },
  {
    title: "Bartending",
    path: "bartending",
    img: bartending,
    imAlt: "barista",

    description:
      "A bartending course covering essential and advanced skills in mixing, service, and bar operations.",
  },
  {
    title: "Housekeeping",
    path: "housekeeping",
    img: housekeeping,
    imAlt: "housekeeping",

    description:
      "A housekeeping course covering cleaning, room setup, equipment use, and management basics.",
  },
  {
    title: "F&B Service",
    path: "fb-service",
    img: foodBeverage,
    imAlt: "fb-service",

    description:
      "A course in service skills, customer care, and dining etiquette for quality guest experiences.",
  },

  {
    title: "Front Office Management",
    path: "front-office-management",
    img: frontOffice,
    imAlt: "front-office-management",

    description:
      "A front office course covering key duties, skills, and professional conduct needed for the role.",
  },
];

export const diplomaCourse = [
  {
    title: "Level 2 Diploma in food preparation and culinary arts",
    path: "food-preparation-culinary-arts",
    img: foodPreparation,
    description:
      "The Level 2 Diploma builds essential culinary skills and food safety knowledge for careers in the food industry.",
  },
];
