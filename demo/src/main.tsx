// the kit's fonts.css can't find the package from the repo root: load the same files here
import "@fontsource/nunito-sans/latin-400.css";
import "@fontsource/nunito-sans/cyrillic-400.css";
import "@fontsource/nunito-sans/latin-500.css";
import "@fontsource/nunito-sans/cyrillic-500.css";
import "@fontsource/nunito-sans/latin-600.css";
import "@fontsource/nunito-sans/cyrillic-600.css";
import "@fontsource/nunito-sans/latin-700.css";
import "@fontsource/nunito-sans/cyrillic-700.css";
import "@fontsource/nunito-sans/latin-800.css";
import "@fontsource/nunito-sans/cyrillic-800.css";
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
