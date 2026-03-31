import { createBrowserRouter } from "react-router-dom";
import Login from "./features/auth/pages/Login";
import Register from "./features/auth/pages/Register";
import Protected from "./Protected";
import Home from "./features/ai/pages/Home";
import Reports from "./features/ai/pages/Reports";
import ViewReport from "./features/ai/pages/VIewReport";


const router = createBrowserRouter([
  {
    path: "/",
    element: <Protected> <Home /></Protected>,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
   {
    path: "/reports",
    element: <Protected><Reports/></Protected>,
  },
  {
    path: "/report/:id",
    element: <Protected><ViewReport/></Protected>,
  },
]);

export default router;