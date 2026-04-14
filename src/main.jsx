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

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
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
