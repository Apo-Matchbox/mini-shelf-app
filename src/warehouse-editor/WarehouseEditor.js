import { createScene } from "./scene/createScene.js";
import { createCamera } from "./scene/createCamera.js";
import { createRenderer } from "./scene/createRenderer.js";

import { createFloor } from "./objects/createFloor.js";
import { createGrid } from "./objects/createGrid.js";

export class WarehouseEditor {
  constructor(container) {
    this.container = container;

    this.scene = createScene();
    this.camera = createCamera(this.container);
    this.renderer = createRenderer(this.container);
  }

  start() {
    const floor = createFloor();
    const grid = createGrid();

    this.scene.add(floor);
    this.scene.add(grid);

    this.renderer.render(this.scene, this.camera);
  }
}