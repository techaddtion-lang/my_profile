import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import ScrollAnimation from "../ScrollAnimation.jsx";
import "./styles.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ScrollAnimation />
  </StrictMode>,
);
