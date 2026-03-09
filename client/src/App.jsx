import "./App.css";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";

import { Toaster } from "react-hot-toast";

import HomePage from "./pages/HomePage";
import { Footer } from "./layout/footer/Footer";
import { AboutPage } from "./pages/AboutPage";
import { Header } from "./layout/header/Header";
import Statistics from "./sections/home/StatisticsSection";
import ContactPage from "./pages/ContactPage";
import { CoursesPage } from "./pages/CoursesPage";
import { BlogPage } from "./pages/BlogPage";
import { GalleryPage } from "./pages/GalleryPage";
import SingleBlogPage from "./pages/SingleBlogPage";
import ScrollToTop from "./components/common/buttons/ScrollToTop";
import NotFoundPage from "./pages/NotFoundPage";
import AdminDashboard from "./feature/admin/pages/dashboard/AdminDashboard";
import Login from "./auths/Login";
import ResetPassword from "./auths/ResetPassword";

// crud
import AddAdminBlogPage from "./feature/admin/pages/blogs/AddAdminBlogPage";
import AdminBlogPage from "./feature/admin/pages/blogs/AdminBlogPage";
import EditBlogAdminBlogPage from "./feature/admin/pages/blogs/EditAdminBlogPage";
// import AddContact from "./feature/admin/pages/Contact/AdminAddContactPage";
import AdminContactPage from "./feature/admin/pages/contact/AdminContactPage";
import AddAdminCoursePage from "./feature/admin/pages/courses/AddAdminCoursePage";
import AdminCoursePage from "./feature/admin/pages/courses/AdminCoursePage";
import DeleteUsers from "./feature/admin/pages/user/DeleteUsers";
import Users from "./feature/admin/pages/user/Users";
import EditCourse from "./feature/admin/pages/courses/EditAdminCoursePage";
import AdminStudentPage from "./feature/admin/pages/student/AdminStudentPage";
import ProtectedRoutes from "./routes/ProtectedRoutes";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import AdminPicturesPage from "./feature/admin/pages/gallery/AdminPicturesPage";
import AddPicture from "./feature/admin/pages/gallery/AdminAddPicture";
import EditPicture from "./feature/admin/pages/gallery/AdminEditPicture";

import AdminTestimonials from "./feature/admin/pages/testimonial/AdminTestimonials";
import AddTestimonial from "./feature/admin/pages/testimonial/AddTestimonial";
import EditTestimonial from "./feature/admin/pages/testimonial/EditTestimonial";
import RegistrationPage from "./pages/RegistrationPage";
import ForgotPassword from "./auths/ForgotPassword";
import StudentTestimonialPage from "./pages/StudentTestimonialPage";
// import CoursesPageSection from "./sections/courses/CoursesPageSection";
import TeamPage from "./pages/TeamPage";

// start courses
import SingleCoursePage from "./pages/SingleCoursePage";
import Chat from "./components/common/chat/Chat";

import HospitalityPage from "./pages/HospitalityPage";

import FoodPreparationAndCulinaryArtsCoursePage from "./pages/courses/hospitality/FoodPreparationAndCulinaryArtsCoursePage";
import BakeryCoursePage from "./pages/courses/hospitality/BakeryCoursePage";
import BaristaCoursePage from "./pages/courses/hospitality/BaristaCoursePage";
import BartendingCoursePage from "./pages/courses/hospitality/BartendingCoursePage";
import CookeryCoursePage from "./pages/courses/hospitality/CookeryCoursePage";
import FBServiceCoursePage from "./pages/courses/hospitality/FBServiceCoursePage";
import FrontOfficeManagementCoursePage from "./pages/courses/hospitality/FrontOfficeManagementCoursePage";
import HousekeepingCoursePage from "./pages/courses/hospitality/HousekeepingCoursePage";
import IndividualSupportPage from "./pages/courses/caregiver/IndividualSupportPage";
import CaregiverAndAgedCarePage from "./pages/courses/caregiver/CaregiverAndAgedCarePage";
import HealthCarePage from "./pages/HealthCarePage";
import NewsAndEventPage from "./pages/NewsAndEventPage";
import AdminNewsEventPage from "./feature/admin/pages/news-event/AdminNewsEventPage";
import AddAdminNewsEventPage from "./feature/admin/pages/news-event/AddAdminNewsEventPage";
import EditAdminNewsEventPage from "./feature/admin/pages/news-event/EditAdminNewsEventPage";
const AppContent = () => {
  let { pathname } = useLocation();

  const isAdminRoute = pathname.startsWith("/admin");

  return (
    <div>
      <ScrollToTop />
      {!isAdminRoute && <Header />}
      <Routes>
        <Route path="/" element={<HomePage />}></Route>
        <Route
          path="/student-registration"
          element={<RegistrationPage />}
        ></Route>
        <Route path="/who-we-are" element={<AboutPage />}></Route>
        <Route path="/statistics" element={<Statistics />}></Route>
        <Route path="/contact" element={<ContactPage />}></Route>
        <Route path="/student" element={<StudentTestimonialPage />}></Route>

        <Route path="/courses" element={<CoursesPage />}></Route>
        <Route
          path="/courses/food-preparation-culinary-arts"
          element={<FoodPreparationAndCulinaryArtsCoursePage />}
        />
        <Route path="/courses/bakery" element={<BakeryCoursePage />} />
        <Route
          path="/courses/individual-support"
          element={<IndividualSupportPage />}
        />
        <Route
          path="/courses/care-giver-aged-care"
          element={<CaregiverAndAgedCarePage />}
        />

        <Route path="/courses/barista" element={<BaristaCoursePage />} />
        <Route path="/courses/bartending" element={<BartendingCoursePage />} />
        <Route path="/courses/cookery" element={<CookeryCoursePage />} />
        <Route path="/courses/fb-service" element={<FBServiceCoursePage />} />
        <Route
          path="/courses/front-office-management"
          element={<FrontOfficeManagementCoursePage />}
        />
        <Route
          path="/courses/housekeeping"
          element={<HousekeepingCoursePage />}
        />
        <Route
          path="/courses/hospitality"
          element={<HospitalityPage />}
        ></Route>

        <Route path="/courses/health-care" element={<HealthCarePage />}></Route>

        <Route path="/team" element={<TeamPage />}></Route>

        <Route path="*" element={<NotFoundPage />}></Route>
        <Route path="/blogs" element={<BlogPage />}></Route>
        <Route path="/news-event" element={<NewsAndEventPage />}></Route>

        <Route path="/blogs/:url" element={<SingleBlogPage />} />
        <Route path="/gallery" element={<GalleryPage />}></Route>

        {/* <Route path="/newcourse" element={<NewCourse />}></Route> */}
        <Route path="/courses/:url" element={<SingleCoursePage />}></Route>

        <Route path="/admin/login" element={<Login />}></Route>
        <Route
          path="/admin/forgot-password"
          element={<ForgotPassword />}
        ></Route>

        <Route
          path="/admin/reset-password/:id/:token"
          element={<ResetPassword />}
        ></Route>

        <Route path="/"></Route>

        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoutes>
              <AdminDashboard />
            </ProtectedRoutes>
          }
        ></Route>

        <Route
          path="/admin/blogs/add-blog"
          element={<AddAdminBlogPage />}
        ></Route>

        <Route
          path="/admin/blogs"
          element={
            <ProtectedRoutes>
              <AdminBlogPage />
            </ProtectedRoutes>
          }
        ></Route>
        <Route
          path="/admin/blog/edit-blog/:id"
          element={
            <ProtectedRoutes>
              <EditBlogAdminBlogPage />
            </ProtectedRoutes>
          }
        ></Route>

        <Route
          path="/admin/pictures/edit-picture/:id"
          element={
            <ProtectedRoutes>
              <EditPicture />
            </ProtectedRoutes>
          }
        ></Route>

        {/* <Route
          path="/admin/contact/delete-contact"
          element={
            <ProtectedRoutes>
              <DeleteContact />
            </ProtectedRoutes>
          }
        ></Route> */}
        <Route
          path="/admin/contact"
          element={
            <ProtectedRoutes>
              <AdminContactPage />
            </ProtectedRoutes>
          }
        ></Route>
        <Route
          path="/admin/courses"
          element={
            <ProtectedRoutes>
              <AdminCoursePage />
            </ProtectedRoutes>
          }
        />
        <Route
          path="/admin/courses/add-course"
          element={
            <ProtectedRoutes>
              <AddAdminCoursePage />
            </ProtectedRoutes>
          }
        ></Route>
        <Route
          path="/admin/courses/edit-course/:id"
          element={
            <ProtectedRoutes>
              <EditCourse />
            </ProtectedRoutes>
          }
        />

        <Route
          path="/admin/users/delete-users"
          element={
            <ProtectedRoutes>
              <DeleteUsers />
            </ProtectedRoutes>
          }
        />
        <Route
          path="/admin/users/"
          element={
            <ProtectedRoutes>
              <Users />
            </ProtectedRoutes>
          }
        />

        <Route
          path="/admin/testimonials/"
          element={
            <ProtectedRoutes>
              <AdminTestimonials />
            </ProtectedRoutes>
          }
        />

        <Route
          path="/admin/testimonials/add-testimonial/"
          element={
            <ProtectedRoutes>
              <AddTestimonial />
            </ProtectedRoutes>
          }
        />

        <Route
          path="/admin/testimonials/edit-testimonial/:id"
          element={
            <ProtectedRoutes>
              <EditTestimonial />
            </ProtectedRoutes>
          }
        />
        <Route
          path="/admin/students"
          element={
            <ProtectedRoutes>
              <AdminStudentPage />
            </ProtectedRoutes>
          }
        />

        <Route
          path="/admin/pictures"
          element={
            <ProtectedRoutes>
              <AdminPicturesPage />
            </ProtectedRoutes>
          }
        ></Route>

        <Route
          path="/admin/news-event"
          element={
            <ProtectedRoutes>
              <AdminNewsEventPage />
            </ProtectedRoutes>
          }
        ></Route>

        <Route
          path="/admin/news-event/add-news-event"
          element={
            <ProtectedRoutes>
              <AddAdminNewsEventPage />
            </ProtectedRoutes>
          }
        ></Route>

        <Route
          path="/admin/news-event/edit-news-event/:id"
          element={
            <ProtectedRoutes>
              <EditAdminNewsEventPage />
            </ProtectedRoutes>
          }
        ></Route>

        <Route
          path="/admin/pictures/add-picture"
          element={<AddPicture />}
        ></Route>
        {/* <Route path="/admin/pictures/edit-picture/:id" element={<}></Route> */}
      </Routes>
      <Chat />
      {!isAdminRoute && <Footer />}
    </div>
  );
};

export default App;

function App() {
  // Create a client
  const queryClient = new QueryClient();

  return (
    <div className="relative flex flex-col min-h-screen">
      <QueryClientProvider client={queryClient}>
        <Router>
          <AppContent />
        </Router>
        <Toaster />
      </QueryClientProvider>
    </div>
  );
}
