// Home base CSS comes from index.html <head>; card.css is imported here
// because a <link> to it failed under vite dev (see AGENTS.md).
import "./styles/card.css";
import "./components/layout-initializer/index.js";
import { initField } from "./components/field/index.js";

initField();
