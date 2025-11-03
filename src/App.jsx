import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./layout/layout.jsx";
import Home from "./page/home.jsx";
import InfoById from "./page/infobyid.jsx";
 

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "todo/:id", element: <InfoById /> },
    ],
  },
]);

const App = () => <RouterProvider router={router} />;

export default App;
