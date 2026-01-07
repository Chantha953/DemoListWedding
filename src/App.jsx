import Auth from "./pages/Auth";
import "./index.css";
import { createBrowserRouter, Router, RouterProvider } from "react-router-dom";
import React from "react";
import CrudData from "./pages/CrudData";
import ProtectRoute from "./protect/ProtectRoute";
const router = createBrowserRouter([
  {
    index : true,
    element: <Auth />,
    errorElement: <h1>Page not found !</h1>,
  },
  {
    path: "/list",
    element: (
      <ProtectRoute>
        <CrudData />
      </ProtectRoute>
    ),
  },
]);
const App = () => {
  return <RouterProvider router={router} />;
};
export default App;
