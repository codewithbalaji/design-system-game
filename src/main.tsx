import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { GAME_PITCH, GAME_TITLE } from "@/app/config";
import "@/design-system/base.css";

const root = document.getElementById("root");
if (!root) throw new Error("Missing #root element");

createRoot(root).render(
  <StrictMode>
    <main>
      <h1>{GAME_TITLE}</h1>
      <p>{GAME_PITCH}</p>
    </main>
  </StrictMode>,
);
