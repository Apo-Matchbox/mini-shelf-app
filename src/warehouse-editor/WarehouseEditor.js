import { createScene } from "./scene/createScene.js";
import { createCamera } from "./scene/createCamera.js";
import { createRenderer } from "./scene/createRenderer.js";

import { createFloor } from "./objects/createFloor.js";
import { createGrid } from "./objects/createGrid.js";

import { createControls } from "./scene/createControls.js";

import { createLighting } from "./scene/createLighting.js";

export class WarehouseEditor {
    constructor(container) {
        this.container = container;

        this.scene = createScene();
        this.camera = createCamera(this.container);
        this.renderer = createRenderer(this.container);

        this.controls = createControls(this.camera, this.renderer.domElement);

        window.addEventListener("resize", () => {
            this.onResize();
        });
    }

    start() {
        const floorConfig = {
            width: 40,
            depth: 40,
        };
        const floor = createFloor(floorConfig.width, floorConfig.depth);
        const grid = createGrid();

        this.scene.add(floor);
        this.scene.add(grid);

        createLighting(this.scene);

        this.renderer.setAnimationLoop(() => {
            this.controls.update();
            this.renderer.render(this.scene, this.camera);
        });
    }

    onResize() {
        const width = this.container.clientWidth;
        const height = this.container.clientHeight;

        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();

        this.renderer.setSize(width, height);
    }
}
