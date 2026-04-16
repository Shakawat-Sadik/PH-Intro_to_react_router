import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router";
import "./index.css";
import App from "./App.jsx";
import Root from "./components/1_Root/1_Root.jsx";
import Home from "./components/1_Root/1.1_Header/1.1.1_Home/1.1.1_Home.jsx";
import Phones from "./components/1_Root/1.1_Header/1.1.2_Mobile_Phones/1.1.2_Mobile_Phones.jsx";
import Laptops from "./components/1_Root/1.1_Header/1.1.3_Laptops/1.1.3_Laptops.jsx";
import PreAndroidPhones from "./components/1_Root/1.1_Header/1.1.2_Mobile_Phones/1.1.2.1_Pre-Android_Phones/1.1.2.1_Pre-Android_Phones.jsx";
import AndroidPhones from "./components/1_Root/1.1_Header/1.1.2_Mobile_Phones/1.1.2.2_Android_Phones/1.1.2.2_Android_Phones.jsx";
import Users from "./components/1_Root/1.0_Users/1.0_Users.jsx";
import Cart from "./components/1_Root/1.5_Cart/1.5_Cart.jsx";
import User from "./components/1_Root/1.0_Users/1.0.2_User.jsx";
import UserDetails from "./components/1_Root/1.0_Users/1.0.1_UserDetails.jsx";
import HydrateFallback from "./components/1_Root/0.1_HydrateFallback.jsx";
import Quotes from "./1.4_Quotes/1.4_Quotes.jsx";
import Quote from "./1.4_Quotes/1.4.1_SingleQuotes/1.4.1_SingleQuotes.jsx";
import QuoteDetail from "./1.4_Quotes/1.4.1_SingleQuotes/1.4.2_QuoteDetail.jsx";
import PreCart from "./components/1_Root/1.5_Cart/1.5.2_PreCart.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    HydrateFallback: HydrateFallback,
    children: [
      { index: true, Component: Home },
      {
        path: "mobiles",
        Component: Phones,
        children: [
          { path: "PreAndroidPhones", Component: PreAndroidPhones },
          { path: "AndroidPhones", Component: AndroidPhones },
        ],
      },
      { path: "laptops", Component: Laptops },
      {
        path: "users",
        loader: async () => await fetch(`https://dummyjson.com/users`), //No use or .json() needed
        Component: Users,
        errorElement: (
          <span className="w-full text-transparent bg-clip-text bg-linear-90 from-[#2C5F2D] to-[#FFE77A]">
            Aw crap!
          </span>
        ),
      },
      {
        path: "/quotes",
        loader: async () => await fetch(`https://dummyjson.com/quotes`),
        Component: Quotes,
        errorElement: (
          <span className="w-full text-transparent bg-clip-text bg-linear-90 from-[#2C5F2D] to-[#FFE77A]">
            Aw crap!
          </span>
        ),
      },
      {
        path: "quotes/:quoteId",
        loader: async({params}) => {return await fetch(`https://dummyjson.com/quotes/${params.quoteId}`)},
        Component: QuoteDetail,
        errorElement: (
          <span className="w-full text-transparent bg-clip-text bg-linear-90 from-[#2C5F2D] to-[#FFE77A]">
            Aw crap!
          </span>
        ),
      },
      {
        path: "cart",
        loader: async () => await fetch(`https://dummyjson.com/carts/`),
        Component: Cart,
        errorElement: (
          <span className="w-full text-transparent bg-clip-text bg-linear-90 from-[#2C5F2D] to-[#FFE77A]">
            Aw crap!
          </span>
        ),
      },
      {
        path: "cart/:cartId",
        loader: async ({ params }) => await fetch(`https://dummyjson.com/carts/${params.cartId}`),
        Component: PreCart,
        errorElement: (
          <span className="w-full text-transparent bg-clip-text bg-linear-90 from-[#2C5F2D] to-[#FFE77A]">
            Aw crap!
          </span>
        ),
      },
      {
        path: "users/:userId", //Route defined for "users/..."
        loader: async ({ params }) => {
          return await fetch(`https://dummyjson.com/users/${params.userId}`);
        },
        Component: UserDetails,
        errorElement: (
          <span className="w-full text-transparent bg-clip-text bg-linear-90 from-[#2C5F2D] to-[#FFE77A]">
            Aw crap!
          </span>
        ),
      },
    ],
  },
  {
    path: "/mobiles",
    Component: Phones,
  },
  {
    path: "alsoApp",
    element: <App />,
  },
  {
    path: "app",
    Component: App,
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
