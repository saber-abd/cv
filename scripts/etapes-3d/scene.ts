// La main de la démo design, rendue en cinq étapes (0 triangles, 1 squelette, 2 volume, 3 matière, 4 lumière).
// Outil ponctuel, hors du site. Il lit le dépôt de la plateforme (R = son dossier, après npm ci) :
//   NODE_PATH=$R/node_modules npx esbuild scene.ts --bundle --format=esm --target=es2022 --alias:@=$R/src --outfile=scene.js
//   R=$R node rendre.cjs <dossier> 120 0 1 2 3 4     puis FFmpeg, 24 images par seconde.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { creerStudio } from '@/lib/motion/studio3d';
import { contacts, porcelaine } from '@/components/design/main/scene/porcelaine';
import { POSES } from '@/components/design/main/scene/poses';
import { Squelette, NB } from '@/components/design/main/scene/squelette';
import { orienter } from '@/components/design/main/scene/partition';
const L = 1120, H = 700;
const canvas = document.querySelector('canvas')!;
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
renderer.setSize(L, H, false);
renderer.toneMapping = THREE.NeutralToneMapping;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
const scene = new THREE.Scene();
const cam = new THREE.PerspectiveCamera(24, L / H, 1, 30);
cam.position.set(0, 0, 3.4 / 2 / Math.tan((24 * Math.PI) / 360));
const studio = creerStudio(renderer, [
  { pos: [-6, 7, 5], taille: [6, 5], force: 7 }, { pos: [8, 2, 3], taille: [1.1, 9], force: 9 },
  { pos: [-9, 0, -2], taille: [2, 9], force: 4, couleur: 0xbfd0ff }, { pos: [0, 9, -5], taille: [10, 2], force: 4 },
  { pos: [3, -7, 6], taille: [7, 3], force: 1.1, couleur: 0x4060ff }, { pos: [-2, 3.4, 9], taille: [9, 3.4], force: 1.5 },
], { haut: 0xdfe4f5, bas: 0x2a3ed8, force: 0.62 });
const cle = new THREE.DirectionalLight(0xfff6ea, 3.1); cle.position.set(-4.4, 4.8, 4.4); cle.castShadow = true;
cle.shadow.mapSize.setScalar(1536); cle.shadow.radius = 5; cle.shadow.bias = -0.0006; cle.shadow.normalBias = 0.018;
Object.assign(cle.shadow.camera, { left: -3.4, right: 3.4, top: 2.8, bottom: -2.8, near: 2, far: 14 });
const contre = new THREE.DirectionalLight(0xcfdcff, 1.9); contre.position.set(4.5, 1.6, -3);
const ciel = new THREE.HemisphereLight(0xfff6ea, 0x3050ff, 0.42);
const plate = new THREE.HemisphereLight(0xffffff, 0x9aa79f, 2.6);
const face = new THREE.DirectionalLight(0xffffff, 1.3); face.position.set(-2, 3, 5);
const mur = new THREE.Mesh(new THREE.PlaneGeometry(16, 12), new THREE.ShadowMaterial({ color: 0x061a86, opacity: 0.46, toneMapped: false }));
mur.position.z = -1.25; mur.receiveShadow = true;
scene.add(cle, contre, ciel, plate, face, mur);
const DOS = '/public/modeles/design/main/';
const carte = async (n: string) => { const t = await new THREE.TextureLoader().loadAsync(DOS + n); t.flipY = false; t.anisotropy = 4; return t; };
const [gltf, relief, traits] = await Promise.all([new GLTFLoader().loadAsync(DOS + 'main.glb'), carte('relief.webp'), carte('traits.webp')]);
const s = new Squelette(gltf.scene); const contact = contacts(s.os); const peau = porcelaine(relief, traits, contact);
peau.trace.value = 1.02;
const vernis = new THREE.MeshPhysicalMaterial({ color: 0xf0330c, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.03 });
const argile = new THREE.MeshStandardMaterial({ color: 0xc9d2c9, roughness: 0.95 });
const fil = new THREE.MeshBasicMaterial({ color: 0x1d5a41, wireframe: true, toneMapped: false });
const fond = new THREE.MeshBasicMaterial({ color: 0xf4f6f3, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1, toneMapped: false });
const verre = new THREE.MeshBasicMaterial({ color: 0x1d5a41, transparent: true, opacity: 0.13, depthWrite: false, toneMapped: false });
const corps = new THREE.Group(); corps.add(gltf.scene); scene.add(corps);
const maille: Record<string, THREE.SkinnedMesh> = {};
gltf.scene.traverse((o: any) => { if (o.isSkinnedMesh) { o.frustumCulled = false; maille[o.name] = o; } });
const info = Object.fromEntries(Object.entries(maille).map(([n, m]) => [n, { triangles: (m.geometry.index?.count ?? 0) / 3, points: m.geometry.attributes.position.count }]));
// Double de la version légère : le fond cache les triangles de l'arrière.
const doubleFond = maille['main-legere'].clone() as THREE.SkinnedMesh; doubleFond.skeleton = maille['main-legere'].skeleton; doubleFond.material = fond; doubleFond.frustumCulled = false;
maille['main-legere'].parent!.add(doubleFond);
// Os : articulations et segments, dessinés par-dessus.
const os = new THREE.Group(); scene.add(os);
const mOs = new THREE.MeshBasicMaterial({ color: 0x15211b, depthTest: false, toneMapped: false }), mJ = new THREE.MeshBasicMaterial({ color: 0xa33a20, depthTest: false, toneMapped: false });
const bones: THREE.Object3D[] = maille['main'].skeleton.bones;
const seg = bones.filter((b) => (b.parent as any)?.isBone).map((b) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.02, 1, 10), mOs); m.renderOrder = 5; os.add(m); return [b, m] as const; });
const joints = bones.map((b) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.034, 16, 12), mJ); m.renderOrder = 6; os.add(m); return [b, m] as const; });
const A = new THREE.Vector3(), B = new THREE.Vector3(), HAUT = new THREE.Vector3(0, 1, 0);
export function etape(n: number) {
  const m = maille['main'], l = maille['main-legere'], o = maille['ongles'];
  const clair = n < 4; // 0 triangles, 1 squelette, 2 volume, 3 matière, 4 lumière
  scene.background = new THREE.Color(clair ? 0xf4f6f3 : 0x1f3bff);
  l.visible = n === 0; doubleFond.visible = n === 0; l.material = fil;
  m.visible = n > 0; o.visible = n > 1; os.visible = n === 1;
  m.material = n === 1 ? verre : n === 2 ? argile : peau.matiere; o.material = n === 2 ? argile : vernis;
  m.castShadow = n === 4; m.receiveShadow = n === 4; o.castShadow = o.receiveShadow = false;
  const fini = n === 4;
  cle.visible = contre.visible = ciel.visible = fini; mur.visible = fini;
  plate.visible = !fini; face.visible = !fini;
  scene.environment = fini ? studio.texture : null; scene.environmentIntensity = 0.46;
}
const pose = new Array(NB).fill(0), doux = (t: number) => t * t * (3 - 2 * t);
const SUITE = ['index', 'eventail', 'pince'] as const;
const Q1 = orienter([0.02, 1, 0.05], [-0.5, 0, 0.85]).clone(), Q2 = orienter([0.08, 1, 0.05], [0.25, 0, 1]).clone(), Q3 = orienter([-0.12, 1, 0.1], [-0.75, 0.05, 0.65]).clone();
const QS = [Q1, Q2, Q3];
export function image(t: number) {
  const x = (t % 1) * 3, i = Math.floor(x), f = doux(Math.min(1, Math.max(0, (x - i - 0.25) / 0.75)));
  const a = POSES[SUITE[i]], b = POSES[SUITE[(i + 1) % 3]];
  for (let k = 0; k < NB; k++) pose[k] = (a[k] ?? 0) + ((b[k] ?? 0) - (a[k] ?? 0)) * f;
  s.poser(pose);
  corps.quaternion.slerpQuaternions(QS[i], QS[(i + 1) % 3], f);
  corps.scale.setScalar(1.12); corps.position.set(0, 0, 0); corps.updateMatrixWorld(true);
  A.set(0, 0.6, 0).multiplyScalar(1.12).applyQuaternion(corps.quaternion); corps.position.set(0, -0.28, 0).sub(A); corps.updateMatrixWorld(true);
  contact.relire(1.12);
  for (const [b2, m] of joints) m.position.setFromMatrixPosition(b2.matrixWorld);
  for (const [b2, m] of seg) { A.setFromMatrixPosition(b2.matrixWorld); B.setFromMatrixPosition(b2.parent!.matrixWorld); const d = A.distanceTo(B); m.visible = d > 0.001; m.position.copy(A).add(B).multiplyScalar(0.5); m.scale.set(1, d, 1); m.quaternion.setFromUnitVectors(HAUT, A.clone().sub(B).normalize()); }
  renderer.render(scene, cam);
  return canvas.toDataURL('image/jpeg', 0.95);
}
Object.assign(window as any, { etape, image, info, pret: true });
