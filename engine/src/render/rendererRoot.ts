// [TRACE: ENGINE_LAYOUT.md]

import * as THREE from "three";
import type { SimSnapshot, Actor, Plot } from "@/core/types";
import { getSettings } from "@/core/settings";
import { getMousePosition } from "@/input/mouseState";

let scene: THREE.Scene;
let camera: THREE.PerspectiveCamera;
let renderer: THREE.WebGLRenderer;
let sunLight: THREE.DirectionalLight;
let ambientLight: THREE.AmbientLight;
let grassMesh: THREE.InstancedMesh;
let actorMesh: THREE.Mesh;
let plotHighlights: Map<string, THREE.Mesh> = new Map();
let groundGrid: THREE.GridHelper | null = null;
let hoverCellOutline: THREE.LineSegments | null = null;
let raycaster: THREE.Raycaster;
let mouse: THREE.Vector2;
let groundPlane: THREE.Plane;
let groundIntersect: THREE.Vector3;
const panTarget = { x: 0, z: 0 };
let cameraHeight = 25;
const minHeight = 8;
const maxHeight = 60;
const GRID_CELL_SIZE = 10;

export interface RenderContext {
  width: number;
  height: number;
  canvas: HTMLCanvasElement;
}

export function initRender(ctx: RenderContext): void {
  const { canvas } = ctx;
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x1a1a2e);

  camera = new THREE.PerspectiveCamera(60, ctx.width / ctx.height, 0.1, 1000);
  camera.position.set(0, 25, 0);
  camera.lookAt(0, 0, 0);
  camera.up.set(0, 0, -1);

  sunLight = new THREE.DirectionalLight(0xfff5e6, 1);
  sunLight.position.set(30, 40, 20);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.width = 1024;
  sunLight.shadow.mapSize.height = 1024;
  sunLight.shadow.camera.near = 0.5;
  sunLight.shadow.camera.far = 150;
  sunLight.shadow.camera.left = -40;
  sunLight.shadow.camera.right = 40;
  sunLight.shadow.camera.top = 40;
  sunLight.shadow.camera.bottom = -40;
  sunLight.shadow.bias = -0.0001;
  scene.add(sunLight);
  const sunTarget = new THREE.Object3D();
  sunTarget.position.set(0, 0, 0);
  scene.add(sunTarget);
  sunLight.target = sunTarget;
  ambientLight = new THREE.AmbientLight(0x404060, 0.4);
  scene.add(ambientLight);

  const groundGeo = new THREE.PlaneGeometry(80, 80);
  const groundMat = new THREE.MeshStandardMaterial({ color: 0x2d4a2d });
  const ground = new THREE.Mesh(groundGeo, groundMat);
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = 0;
  ground.receiveShadow = true;
  scene.add(ground);

  const grassCount = 800;
  const bladeGeo = new THREE.BoxGeometry(0.15, 0.4, 0.02);
  const bladeMat = new THREE.MeshStandardMaterial({ color: 0x3d6b3d });
  grassMesh = new THREE.InstancedMesh(bladeGeo, bladeMat, grassCount);
  grassMesh.castShadow = true;
  const dummy = new THREE.Object3D();
  for (let i = 0; i < grassCount; i++) {
    dummy.position.set(
      (Math.random() - 0.5) * 70,
      0.2,
      (Math.random() - 0.5) * 70
    );
    dummy.rotation.y = Math.random() * Math.PI * 2;
    dummy.updateMatrix();
    grassMesh.setMatrixAt(i, dummy.matrix);
  }
  grassMesh.instanceMatrix.needsUpdate = true;
  scene.add(grassMesh);

  const actorGeo = new THREE.CylinderGeometry(0.4, 0.5, 1.2, 8);
  const actorMat = new THREE.MeshStandardMaterial({ color: 0xe8a050 });
  actorMesh = new THREE.Mesh(actorGeo, actorMat);
  actorMesh.castShadow = true;
  actorMesh.receiveShadow = true;
  scene.add(actorMesh);

  raycaster = new THREE.Raycaster();
  mouse = new THREE.Vector2();
  groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  groundIntersect = new THREE.Vector3();

  groundGrid = new THREE.GridHelper(80, 8, 0x444444, 0x333333);
  groundGrid.position.y = 0.01;
  groundGrid.rotation.x = -Math.PI / 2;
  groundGrid.visible = false;
  scene.add(groundGrid);

  const hoverGeo = new THREE.EdgesGeometry(new THREE.PlaneGeometry(GRID_CELL_SIZE, GRID_CELL_SIZE));
  const hoverMat = new THREE.LineBasicMaterial({ color: 0x88ff88, linewidth: 2 });
  hoverCellOutline = new THREE.LineSegments(hoverGeo, hoverMat);
  hoverCellOutline.rotation.x = -Math.PI / 2;
  hoverCellOutline.position.set(0, 0.015, 0);
  hoverCellOutline.visible = false;
  scene.add(hoverCellOutline);

  renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.setSize(ctx.width, ctx.height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
}

export function resize(width: number, height: number): void {
  if (!camera || !renderer) return;
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.setSize(width, height);
}

function updateSunFromClock(dayProgress: number): void {
  if (!sunLight) return;
  const angle = (dayProgress - 0.25) * 2 * Math.PI;
  const radius = 50;
  sunLight.position.set(radius * Math.cos(angle), radius * Math.sin(angle), 0);
  const sunHeight = Math.sin(dayProgress * Math.PI);
  sunLight.intensity = Math.max(0, sunHeight * 1.2);
  const warmth = 1 - Math.abs(dayProgress - 0.5) * 2;
  sunLight.color.setRGB(1, 0.95 + warmth * 0.05, 0.9 + warmth * 0.1);
  const ambient = 0.15 + sunHeight * 0.35;
  if (ambientLight) ambientLight.intensity = ambient;
}

function updateActorMesh(actors: Actor[]): void {
  if (actors.length > 0) {
    const a = actors[0];
    actorMesh.position.set(a.x, 0.6, a.z);
    actorMesh.visible = true;
  } else {
    actorMesh.visible = false;
  }
}

function updatePlotHighlights(plots: Plot[]): void {
  const highlightIds = new Set(
    plots.filter((p) => p.selected || p.preferred).map((p) => p.id)
  );
  for (const [id, mesh] of plotHighlights) {
    if (!highlightIds.has(id)) {
      scene.remove(mesh);
      plotHighlights.delete(id);
    }
  }
  for (const p of plots) {
    if ((p.selected || p.preferred) && !plotHighlights.has(p.id)) {
      const geo = new THREE.PlaneGeometry(p.bounds.width, p.bounds.depth);
      const color = p.preferred ? 0x00ff88 : 0xffff00;
      const mat = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: p.preferred ? 0.35 : 0.25,
        side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.rotation.x = -Math.PI / 2;
      mesh.position.set(
        p.bounds.x + p.bounds.width / 2,
        0.02,
        p.bounds.z + p.bounds.depth / 2
      );
      scene.add(mesh);
      plotHighlights.set(p.id, mesh);
    } else if (highlightIds.has(p.id)) {
      const mesh = plotHighlights.get(p.id);
      if (mesh && mesh.material instanceof THREE.MeshBasicMaterial) {
        const newColor = p.preferred ? 0x00ff88 : 0xffff00;
        const newOpacity = p.preferred ? 0.35 : 0.25;
        if (mesh.material.color.getHex() !== newColor) {
          mesh.material.color.setHex(newColor);
          mesh.material.opacity = newOpacity;
        }
      }
    }
  }
}

function updateGroundGridAndHover(): void {
  const { groundGridVisible } = getSettings();
  if (groundGrid) groundGrid.visible = groundGridVisible;

  const { x: clientX, y: clientY, over } = getMousePosition();
  if (!hoverCellOutline || !over || !camera || !renderer) {
    if (hoverCellOutline) hoverCellOutline.visible = false;
    return;
  }
  const hit = raycastToGround(clientX, clientY);
  if (!hit) {
    hoverCellOutline.visible = false;
    return;
  }
  const cellMinX = Math.floor(hit.x / GRID_CELL_SIZE) * GRID_CELL_SIZE;
  const cellMinZ = Math.floor(hit.z / GRID_CELL_SIZE) * GRID_CELL_SIZE;
  const cellCenterX = cellMinX + GRID_CELL_SIZE / 2;
  const cellCenterZ = cellMinZ + GRID_CELL_SIZE / 2;
  if (Math.abs(cellCenterX) <= 40 && Math.abs(cellCenterZ) <= 40) {
    hoverCellOutline.position.set(cellCenterX, 0.015, cellCenterZ);
    hoverCellOutline.visible = true;
  } else {
    hoverCellOutline.visible = false;
  }
}

export function render(snap: SimSnapshot): void {
  if (!renderer || !scene || !camera) return;
  updateSunFromClock(snap.clock.dayProgress);
  updateActorMesh(snap.actors);
  updatePlotHighlights(snap.plots);
  updateGroundGridAndHover();
  renderer.render(scene, camera);
}

export function raycastToGround(screenX: number, screenY: number): { x: number; z: number } | null {
  if (!camera || !renderer) return null;
  const rect = renderer.domElement.getBoundingClientRect();
  mouse.x = ((screenX - rect.left) / rect.width) * 2 - 1;
  mouse.y = -((screenY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(mouse, camera);
  raycaster.ray.intersectPlane(groundPlane, groundIntersect);
  return { x: groundIntersect.x, z: groundIntersect.z };
}

export function getCamera(): THREE.PerspectiveCamera | null {
  return camera ?? null;
}

export function panCamera(dx: number, dz: number): void {
  if (!camera) return;
  panTarget.x += dx;
  panTarget.z += dz;
  camera.position.set(panTarget.x, cameraHeight, panTarget.z);
  camera.lookAt(panTarget.x, 0, panTarget.z);
}

export function zoomCamera(delta: number): void {
  cameraHeight = Math.min(maxHeight, Math.max(minHeight, cameraHeight - delta));
  if (camera) {
    camera.position.set(panTarget.x, cameraHeight, panTarget.z);
    camera.lookAt(panTarget.x, 0, panTarget.z);
  }
}
