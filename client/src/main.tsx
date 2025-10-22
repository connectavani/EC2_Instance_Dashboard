// import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router";
import { ThemeProvider } from "@/components/theme-provider";
import RoutesApp from './app/auth/routes.tsx';
import { ToastContainer } from "react-toastify";

createRoot(document.getElementById("root")!).render(
  // <StrictMode>
    // <Provider>
      <ThemeProvider defaultTheme="light" storageKey="vite-ui-theme">
        <RouterProvider router={RoutesApp} />
        <ToastContainer />
      </ThemeProvider>
    // </Provider>
  // </StrictMode>
);
