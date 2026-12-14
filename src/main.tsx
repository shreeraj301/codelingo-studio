import { createRoot } from "react-dom/client";
import { App } from "./App";
import "./styles/studio.css";
import "./catalogue/catalogue.css";
createRoot(document.getElementById("app")!).render(<App />);
