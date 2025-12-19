import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import HomePage from "./homepage";
import Navbar from "./navbar";
import Menu from "./menu";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Navbar />
    <HomePage />
    <Menu />
  </StrictMode>
);
