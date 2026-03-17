import { createBrowserRouter } from "react-router";
import RootLayout from "./components/RootLayout";
import StudentDashboard from "./components/StudentDashboard";
import CoursePage from "./components/CoursePage";
import CoursePlayer from "./components/CoursePlayer";
import InstructorDashboard from "./components/InstructorDashboard";
import B2BPortal from "./components/B2BPortal";
import Checkout from "./components/Checkout";
import InvoiceHistory from "./components/InvoiceHistory";
import AdminPortal from "./components/AdminPortal";
import ExplorePage from "./components/ExplorePage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: StudentDashboard },
      { path: "explore", Component: ExplorePage },
      { path: "course/:id", Component: CoursePage },
      { path: "instructor", Component: InstructorDashboard },
      { path: "b2b", Component: B2BPortal },
      { path: "checkout", Component: Checkout },
      { path: "invoices", Component: InvoiceHistory },
      { path: "admin", Component: AdminPortal },
    ],
  },
  {
    path: "/player/:id",
    Component: CoursePlayer,
  },
]);
