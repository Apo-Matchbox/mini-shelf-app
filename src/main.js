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

            <button
                class="shelf-panel__add-button"
                id="add-shelf-button"
                type="button"
                aria-expanded="false"
                aria-controls="shelf-form"
            >
                Add Shelf
            </button>

            <form class="shelf-form" id="shelf-form" hidden>
                <label class="shelf-form__field">
                    <span>Width</span>
                    <div class="shelf-form__input-group">
                        <input
                            type="number"
                            name="widthMm"
                            min="1"
                            step="1"
                            required
                        />
                        <span>mm</span>
                    </div>
                </label>

                <label class="shelf-form__field">
                    <span>Depth</span>
                    <div class="shelf-form__input-group">
                        <input
                            type="number"
                            name="depthMm"
                            min="1"
                            step="1"
                            required
                        />
                        <span>mm</span>
                    </div>
                </label>

                <label class="shelf-form__field">
                    <span>Height</span>
                    <div class="shelf-form__input-group">
                        <input
                            type="number"
                            name="heightMm"
                            min="1"
                            step="1"
                            required
                        />
                        <span>mm</span>
                    </div>
                </label>

                <label class="shelf-form__field">
                    <span>Usable Width</span>
                    <div class="shelf-form__input-group">
                        <input
                            type="number"
                            name="usableWidthMm"
                            min="1"
                            step="1"
                            required
                        />
                        <span>mm</span>
                    </div>
                </label>

                <label class="shelf-form__field">
                    <span>Levels</span>
                    <input
                        type="number"
                        name="levelCount"
                        min="1"
                        step="1"
                        required
                    />
                </label>

                <label class="shelf-form__field">
                    <span>Quantity</span>
                    <input
                        type="number"
                        name="quantity"
                        min="1"
                        step="1"
                        value="1"
                        required
                    />
                </label>
            </form>
    </aside>
    </main>
`;

const editorWorkspace = document.querySelector(".editor-workspace");
const editor = new WarehouseEditor(editorWorkspace);
editor.start();

const addShelfButton = document.querySelector("#add-shelf-button");
const shelfForm = document.querySelector("#shelf-form");

addShelfButton.addEventListener("click", () => {
    const isOpen = addShelfButton.getAttribute("aria-expanded") === "true";

    addShelfButton.setAttribute("aria-expanded", String(!isOpen));
    shelfForm.hidden = isOpen;
});
