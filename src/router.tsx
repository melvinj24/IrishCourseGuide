import React from "react";
import { createBrowserRouter } from "react-router-dom";

// Pages
import CourseSearch from "./pages/CourseSearch";
import CourseDetails from "./pages/CourseDetails";
import ProfessorDetails from "./pages/ProfessorDetails";
import CompareCourses from "./pages/CompareCourses";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <CourseSearch />,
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
]);
