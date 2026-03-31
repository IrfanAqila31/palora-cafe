import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

// Page Imports
import HomePage from "./pages/HomePage";
import Menu from "./pages/Menu";

// Component Imports
import Navbar from "./components/Navbar";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Navbar />
    <HomePage />
    <Menu />
  </StrictMode>
);
