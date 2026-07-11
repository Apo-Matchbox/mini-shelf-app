import * as THREE from "three";

export function createScene() {
    const scene = new THREE.Scene();

    scene.background = new THREE.Color(0xf3f4f6);

    return scene;
}
