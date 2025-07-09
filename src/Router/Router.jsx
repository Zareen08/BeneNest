import {createBrowserRouter} from "react-router";
import Header from "../Components/Header/Header";


const router = createBrowserRouter([
  {
    path: "/",
    element: <Header></Header>,
  },
]);

export default router;