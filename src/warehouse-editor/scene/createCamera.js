import * as THREE from "three";

export function createCamera(container) {
  const aspectRatio = container.clientWidth / container.clientHeight;

  const camera = new THREE.PerspectiveCamera(
    60,
    aspectRatio,
    0.1,
    1000
  );

  camera.position.set(20, 20, 20);
  camera.lookAt(0, 0, 0);

  return camera;
}