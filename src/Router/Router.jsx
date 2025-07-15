import {createBrowserRouter} from "react-router";
import MainLayout from "../Layout/MainLayout";
import Home from "../Pages/Home/Home";
import AddScholarship from "../Pages/AddScholarship/AddScholarship";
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



const router = createBrowserRouter([
  {
     path: "/",
   
    Component: MainLayout,
    children: [
        {
            index: true, 
            loader: homeLoader,
            Component: Home
        },
        {
            path: "/addscholarships", 
            Component: AddScholarship
        },
        {
            path: "/login", 
            Component: Login
        },
        {
            path: "/register", 
            Component: Register
        },
       {
            path: "/scholarships/details/:id",
            Component: ScholarshipDetails
       },
       {
            path: "/scholarships",
            Component: AllScholarships
       },
    
       {
            path: "/apply-scholarship/:id",
            Component: ApplyScholarship
       },
       {
             path: '/scholarships/:scholarshipCategory',
            
            Component:FindByCat
       },
       {
  path: '/payment-success',
  Component: PaymentSuccess
},
{
  path: '/payment-cancel',
  element: <div className="text-center py-20">Payment cancelled.</div>
}
    
      ]
  },
  {
  path: "/dashboard",
  element: <PrivateRoute> <DashboardLayout /></PrivateRoute>,
  children: [
    {path: '/dashboard', element: <DashboardHome /> },
    { path: "profile", element: <MyProfile /> },
    { path: "applications", element: <MyApplications /> },
    { path: "reviews", element: <MyReviews /> },
  ]
}
]);

export default router;