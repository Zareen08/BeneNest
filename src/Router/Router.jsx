import { createBrowserRouter } from "react-router";
import MainLayout from "../Layout/MainLayout";
import Home from "../Pages/Home/Home";
import Login from "../Pages/Login/Login";
import Register from "../Pages/Register/Resister";
import ScholarshipDetails from "../Pages/ScholarshipDetails/ScholarshipDetails";
import AllScholarships from "../Pages/AllScholarships/AllScholarships";
import PrivateRoute from "./PrivateRoute";
import DashboardLayout from "../Layout/DashboardLayout";
import MyProfile from "../Pages/DashBoard/MyProfile";
import MyApplications from "../Pages/DashBoard/MyApplications";
import MyReviews from "../Pages/DashBoard/MyReviews";
import ApplyScholarship from "../Pages/ApplyScholarships/ApplyScholarship";
import FindByCat from "../Pages/FindByCat/FindByCat";
import { homeLoader } from "../Components/HomeLoader/HomeLoader";
import PaymentSuccess from "../Pages/Home/PaymentSuccess/PaymentSuccess";
import DashboardHome from "../Pages/DashBoard/DashboardHome";
import Terms from "../Pages/Terms/Terms";
import AllReviews from "../Pages/DashBoard/AllReviews";
import AllAppliedScholarship from "../Pages/DashBoard/AllAppliedScholarship";
import AddScholarship from "../Pages/DashBoard/AddScholarship";
import ManageScholarships from "../Pages/DashBoard/ManageScholarship";
import ManageAppliedApplication from "../Pages/DashBoard/ManageAppliedApplication";
import ManageUsers from "../Pages/DashBoard/ManageUsers";
import ManageReview from "../Pages/DashBoard/ManageReview";
import AnalyticsChart from "../Pages/DashBoard/AnalyticsChart";
import UpdateScholarship from "../Pages/DashBoard/UpdateScholarship";
import Contact from "../Pages/Contact/Contact";
import Message from "../Pages/DashBoard/Message";
import About from "../Pages/About/About";
import Privacy from "../Pages/Privacy/Privacy";
import Error from "../Components/Error/Error";
import Loader from "../Components/Loader/Loader";

const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    errorElement: <Error></Error>,
    children: [
      {
        index: true,
        hydrateFallbackElement:<Loader></Loader>,
        loader: homeLoader,
        Component: Home,
      },
      {
        path: "/login",
        Component: Login,
      },
      {
        path: "/register",
        Component: Register,
      },
      {
        path: "/scholarships/details/:id",
        Component: ScholarshipDetails,
      },
      {
        path: "/scholarships",
        Component: AllScholarships,
      },
      {
        path: "/apply-scholarship/:id",
        element: (
          <PrivateRoute>
            <ApplyScholarship />
          </PrivateRoute>
        ),
      },
      {
        path: "/scholarships/:scholarshipCategory",
        Component: FindByCat,
      },
      {
        path: "/payment-success",
        Component: PaymentSuccess,
      },
      {
        path: "/payment-cancel",
        element: <div className="text-center py-20">Payment cancelled.</div>,
      },
      {
        path: "/terms",
        element: <Terms />,
      },
      {
        path: "/privacy",
        element: <Privacy />,
      },
      {
        path: "/contact",
        element: <Contact />,
      },
      {
        path: "/about",
        element: <About />,
      },
      { path: "scholarships/update/:id",
        hydrateFallbackElement:<Loader></Loader>,
        loader: ({ params }) => fetch(`https://scholarship-server-tan.vercel.app/scholarships/${params.id}`),
        element: <UpdateScholarship /> },
    ],
  },

  
  {
    path: "/dashboard",
    hydrateFallbackElement:<Loader></Loader>,
    element: (
      <PrivateRoute>
        <DashboardLayout />
      </PrivateRoute>
    ),
    children: [
      { path: "", element: <DashboardHome /> },
      { path: "profile", element: <MyProfile /> },
      { path: "applications", element: <MyApplications /> },
      { path: "reviews", element: <MyReviews /> },
      { path: "manage-scholarships", element: <ManageScholarships /> },
      { path: "all-reviews", element: <AllReviews /> },
      { path: "all-applied-scholarship", element: <AllAppliedScholarship /> },
      { path: "add-scholarship", element: <AddScholarship /> },
      { path: "manage-applied-application", element: <ManageAppliedApplication /> },
      { path: "manage-users", element: <ManageUsers /> },
      { path: "manage-review", element: <ManageReview /> },
      { path: "analytics", element: <AnalyticsChart /> },
      { path: "messages", element: <Message /> },
      
      
    ],
  },
]);

export default router;
