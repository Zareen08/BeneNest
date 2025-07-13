import {createBrowserRouter} from "react-router";
import MainLayout from "../Layout/MainLayout";
import Home from "../Pages/Home/Home";
import AddScholarship from "../Pages/AddScholarship/AddScholarship";
import Login from "../Pages/Login/Login";
import Register from "../Pages/Register/Resister";
import ScholarshipDetails from "../Pages/ScholarshipDetails/ScholarshipDetails";


const router = createBrowserRouter([
  {
     path: "/",
   
    Component: MainLayout,
    children: [
        {
            index: true, 
           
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
      ]
  },
]);

export default router;