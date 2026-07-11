import "./styles.css";
import { WarehouseEditor } from "./warehouse-editor/WarehouseEditor.js";

const app = document.querySelector("#app");
app.innerHTML = `
    <main class="app-layout">
        <section class="editor-workspace" aria-label="3D warehouse editor"></section>

        <aside class="shelf-panel">
            <div class="shelf-panel__header">
                <h1>Shelf Builder</h1>
                <p>Create a shelf specification before placing it on the floor.</p>
            </div>

            <button class="shelf-panel__add-button" type="button">
                Add Shelf
            </button>
        </aside>
    </main>
`;

const editorWorkspace = document.querySelector(".editor-workspace");
const editor = new WarehouseEditor(editorWorkspace);
editor.start();
