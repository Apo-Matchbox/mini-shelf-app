import * as THREE from "three";

export function createGrid() {
    const grid = new THREE.GridHelper(40, 40);

    return grid;
}
