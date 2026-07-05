import "./styles.css";
import { WarehouseEditor } from "./warehouse-editor/WarehouseEditor.js";

const app = document.querySelector("#app");

const editor = new WarehouseEditor(app);
editor.start();

