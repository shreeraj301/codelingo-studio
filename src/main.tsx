import { createRoot } from "react-dom/client";
import { App } from "./App";
import "./styles/studio.css";
import "./catalogue/catalogue.css";
import "./lab/lab.css";
import "./styles/shell.css";
import "./styles/layout.css";
createRoot(document.getElementById("app")!).render(<App />);
