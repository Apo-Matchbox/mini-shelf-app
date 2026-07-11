import * as THREE from "three";

export function createFloor(width, depth) {
    const geometry = new THREE.PlaneGeometry(width, depth);

    const material = new THREE.MeshStandardMaterial({
        color: 0xd1d5db,
        side: THREE.DoubleSide,
    });

    const floor = new THREE.Mesh(geometry, material);

    floor.rotation.x = -Math.PI / 2;

    return floor;
}
