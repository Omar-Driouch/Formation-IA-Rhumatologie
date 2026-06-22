import { createBrowserRouter } from "react-router-dom";
import RootLayout from "./layouts/RootLayout";
import LandingPage from "./pages/LandingPage";
import AgendaPage from "./pages/AgendaPage";
import CaseDetailPage from "./pages/CaseDetailPage";
import NotFoundPage from "./pages/NotFoundPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <NotFoundPage />,
    children: [
      { index: true, element: <LandingPage /> },
      { path: "agenda", element: <AgendaPage /> },
      { path: "cas/:slug", element: <CaseDetailPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);
