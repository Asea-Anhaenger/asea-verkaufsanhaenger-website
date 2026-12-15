import {
  ACESFilmicToneMapping,
  CanvasTexture,
  Color,
  DirectionalLight,
  Fog,
  Mesh,
  MeshStandardMaterial,
  Object3D,
  PCFShadowMap,
  PlaneGeometry,
  PMREMGenerator,
  RepeatWrapping,
  Scene,
  SRGBColorSpace,
  WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const STUDIO_HORIZON = "#b4c2c8";

const FLOOR_SIZE = 160;

function createFloorTexture() {
  const tile = document.createElement("canvas");
  tile.width = tile.height = 256;
  const context = tile.getContext("2d");
  if (!context) throw new Error("Unable to create studio floor");

  context.fillStyle = "#738792";
  context.fillRect(0, 0, 256, 256);
  context.fillStyle = "#8498a2";
  context.fillRect(0, 0, 1, 256);
  context.fillRect(0, 0, 256, 1);

  const texture = new CanvasTexture(tile);
  texture.colorSpace = SRGBColorSpace;
  texture.wrapS = texture.wrapT = RepeatWrapping;
  texture.repeat.set(FLOOR_SIZE, FLOOR_SIZE);
  texture.anisotropy = 4;
  return texture;
}

function configureKeyShadow(light: DirectionalLight) {
  light.castShadow = true;
  light.shadow.mapSize.set(2048, 2048);
  light.shadow.camera.left = -4.5;
  light.shadow.camera.right = 4.5;
  light.shadow.camera.top = 4.5;
  light.shadow.camera.bottom = -2.5;
  light.shadow.camera.near = 0.5;
  light.shadow.camera.far = 22;
  light.shadow.bias = -0.00025;
  light.shadow.normalBias = 0.025;
  light.shadow.radius = 2;
}

export function installStudioEnvironment(scene: Scene, renderer: WebGLRenderer) {
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.95;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;

  scene.background = new Color(STUDIO_HORIZON);
  scene.fog = new Fog(STUDIO_HORIZON, 10.5, 20);

  const roomEnvironment = new RoomEnvironment();
  const pmremGenerator = new PMREMGenerator(renderer);
  const environmentTarget = pmremGenerator.fromScene(roomEnvironment, 0.04);
  scene.environment = environmentTarget.texture;
  scene.environmentIntensity = 0.5;

  const lightTarget = new Object3D();
  lightTarget.position.set(0, 1, 0);
  scene.add(lightTarget);

  const keyLight = new DirectionalLight(0xfff8ed, 1.85);
  keyLight.position.set(-5, 8, 6);
  keyLight.target = lightTarget;
  configureKeyShadow(keyLight);
  scene.add(keyLight);

  const fillLight = new DirectionalLight(0xffffff, 0.55);
  fillLight.position.set(5, 4, 2);
  fillLight.target = lightTarget;
  scene.add(fillLight);

  const rimLight = new DirectionalLight(0xfff4e6, 0.6);
  rimLight.position.set(2, 6, -6);
  rimLight.target = lightTarget;
  scene.add(rimLight);

  const floorTexture = createFloorTexture();
  const floorMaterial = new MeshStandardMaterial({
    map: floorTexture,
    roughness: 0.9,
    metalness: 0,
  });
  const floor = new Mesh(new PlaneGeometry(FLOOR_SIZE, FLOOR_SIZE), floorMaterial);
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.4;
  floor.receiveShadow = true;
  scene.add(floor);

  return {
    dispose() {
      scene.remove(floor, keyLight, fillLight, rimLight, lightTarget);
      scene.background = null;
      scene.environment = null;
      scene.fog = null;
      floor.geometry.dispose();
      floorTexture.dispose();
      floorMaterial.dispose();
      keyLight.shadow.dispose();
      environmentTarget.dispose();
      pmremGenerator.dispose();
      roomEnvironment.dispose();

    },
  };
}
