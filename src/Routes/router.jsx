import { createBrowserRouter } from "react-router";
import Home from "../Pages/Home";
import Navbar from "../Components/Header/Navbar";
import AuthLayout from "./AuthLayout";
import HomeLayout from "../Layouts/HomeLayout";
import Categories from "../Components/Category/Categories";
import Subscription from "../Components/subscription/Subscription";
import Login from "../Pages/Login";
import Register from "../Pages/Register";

const router = createBrowserRouter(
  [
    {
      path:"/",
      Component:HomeLayout,
      children:[
        {
          path:"",
          element:<Home></Home>
        },
        {
          path:"/category/:id",
          Component:Subscription,
          loader:() => fetch("/subData.json")
         
        }
      ]
    },
    {
      path: "/auth",
      Component:AuthLayout,
      children:[
        {
          path:"/auth/login",
          Component:Login
        },
        {
          path:"/auth/register",
          Component:Register
        }
      ]
     
    },
    {
      path:"subscription",
      element: <h2>Subscription Layout</h2>
    },
    {
      path:"/*",
      element: <h2>Error 404</h2>
    },
  ]
)

export default router;