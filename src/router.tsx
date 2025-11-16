// src/router.tsx
import React from "react";
import { createBrowserRouter } from "react-router-dom";

import CourseSearch from "./pages/CourseSearch";
import CourseDetails from "./pages/CourseDetails";
import ProfessorDetails from "./pages/ProfessorDetails";
import CompareCourses from "./pages/CompareCourses";
import ProfilePage from "./pages/Profile";

const basename = import.meta.env.BASE_URL || "/";

const ErrorScreen = () => (
  <div style={{ padding: "2rem" }}>
    <h1>Something went wrong</h1>
    <p>Please go back to the home page.</p>
    <a href="/">Back to home</a>
  </div>
);

export const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <CourseSearch />,
      errorElement: <ErrorScreen />,
    },
    {
      path: "/course/:id",
      element: <CourseDetails />,
    },
    {
      path: "/professor/:id",
      element: <ProfessorDetails />,
    },
    {
      path: "/compare",
      element: <CompareCourses />,
    },
    {
      path: "/profile",
      element: <ProfilePage />,
    },
  ],
  { basename }
);
