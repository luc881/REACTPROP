import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Welcome from "./pages/Welcome/Welcome.jsx";
import Pregunta from "./pages/Pregunta/Pregunta.jsx";
import Accept from "./pages/Accept/Accept.jsx";

const router = createBrowserRouter([
  { path: "/", element: <Welcome /> },
  { path: "/pregunta", element: <Pregunta /> },
  { path: "/accept", element: <Accept /> },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
