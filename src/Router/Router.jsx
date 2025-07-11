import {createBrowserRouter} from "react-router";
import MainLayout from "../Layout/MainLayout";
import Home from "../Pages/Home/Home";
import AddScholarship from "../Pages/AddScholarship/AddScholarship";
import Login from "../Pages/Login/Login";
import Register from "../Pages/Register/Resister";


const router = createBrowserRouter([
  {
     path: "/",
    errorElement: <Error></Error>,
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
      ]
  },
]);

export default router;