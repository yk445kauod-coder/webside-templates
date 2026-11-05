import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import { vertical } from "./verticals";

// Apply the chosen business type's identity.
document.title = vertical.brand.name;
document.documentElement.style.setProperty("--primary", vertical.primary);

createRoot(document.getElementById("root")!).render(<App />);
