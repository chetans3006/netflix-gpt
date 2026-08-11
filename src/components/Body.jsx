import React from "react";
import Login from "./Login";
import Browse from "./Browse";
import AuthRoute from "./AuthRoute";
import { RouterProvider, createBrowserRouter } from "react-router-dom";

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: (
      <AuthRoute requireAuth={false}>
        <Login />
      </AuthRoute>
    ),
  },
  {
    path: "/browse",
    element: (
      <AuthRoute requireAuth={true}>
        <Browse />
      </AuthRoute>
    ),
  },
]);

const Body = () => {
  return <RouterProvider router={appRouter} />;
};

export default Body;
