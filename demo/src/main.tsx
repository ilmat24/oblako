import "oblako/fonts.css";
import "oblako/oblako.css";
import "oblako/base.css";
import "./kit.css";

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import Kit from "./Kit";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Kit />
  </StrictMode>,
);
