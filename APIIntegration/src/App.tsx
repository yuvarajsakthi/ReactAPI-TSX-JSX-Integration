import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css";
import Login from "./pages/Login";
import ProtectedRoute from "./auth/ProtectedRoute";
import DoctorPage from "./pages/DoctorPage";
import DoctorForm from "./pages/DoctorForm";
import Navbar from "./pages/Navbar";

const router = createBrowserRouter([
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/",
    element: <ProtectedRoute />,
    children: [
      {
        element: <Navbar />,
        children: [
          { path: "doctors", element: <DoctorPage /> },
          { path: "", element: <DoctorPage /> },
        ],
      },
    ],
  },
  // {
  //     path: "/",
  //     element: <ProtectedRoute />,
  //     children: [
  //       {
  //         element: <Navbar />,
  //         children: [{ path: "doctors", element: <DoctorPage /> }],
  //       },
  //     ],
  //   },
  {
    element: <ProtectedRoute roles={["Admin"]} />,
    children: [
      {
        element: <Navbar />,
        children: [
          { path: "create-doctor", element: <DoctorForm /> },
          { path: "update-doctor", element: <DoctorForm /> },
        ],
      },
    ],
  },

  // {
  //   path: "*",
  //   element: <Login />,
  // },
]);

function App() {
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
