import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./app/app";
import { enableMocking } from "./testing/mocks";

import "./index.css";

const root = document.getElementById("root");
if (!root) throw new Error("No root element found");

await enableMocking();

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <App />
    </StrictMode>,
);
