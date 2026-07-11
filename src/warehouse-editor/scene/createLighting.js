import { AmbientLight, DirectionalLight } from "three";

export function createLighting(scene) {
    const ambientLight = new AmbientLight(0xffffff, 0.6);

    const directionalLight = new DirectionalLight(0xffffff, 1);
    directionalLight.position.set(5, 10, 5);

    scene.add(ambientLight);
    scene.add(directionalLight);
}
