import { createScene } from "./scene/createScene.js";
import { createCamera } from "./scene/createCamera.js";
import { createRenderer } from "./scene/createRenderer.js";

export class WarehouseEditor {
  constructor(container) {
    this.container = container;

    this.scene = createScene();
    this.camera = createCamera(this.container);
    this.renderer = createRenderer(this.container);
  }

  start() {
    this.renderer.render(this.scene, this.camera);
  }
}