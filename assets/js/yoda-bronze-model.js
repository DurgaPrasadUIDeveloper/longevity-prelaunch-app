import * as THREE from 'three';

// Yoda's original outline. Satin gold faces, narrow polished bevels and deep bronze walls.
export const MODEL_WIDTH = 1038 * .65;
export const MODEL_HEIGHT = 720 * .65;
const OUTLINE = "M519 720Q600 720 668.5 693Q737 666 787.5 616.5Q838 567 866 501.5Q879.84 469.11 886.84 434.16H886.89Q968.49 365.93 1038 360Q968.49 354.07 886.89 285.84H886.84Q879.84 250.89 866 218.5Q838 153 787.5 103.5Q737 54 668.5 27Q600 0 519 0Q437 0 369 27Q301 54 250 103Q199 152 171.5 217.5Q157.76 250.23 150.88 285.84H150.83Q69.38 354.07 0 360Q69.38 365.93 150.83 434.16H150.88Q157.76 469.77 171.5 502.5Q199 568 250 617Q301 666 369 693Q437 720 519 720ZM519 615Q461 615 412.5 596Q364 577 328 542.5Q292 508 273 461.5Q262.9 436.79 258.17 409.68H258.22Q295.99 363.97 328.16 360Q295.99 356.03 258.22 310.32H258.17Q262.9 283.21 273 258.5Q292 212 328 177.5Q364 143 412.5 124Q461 105 519 105Q577 105 625.5 124Q674 143 709.5 177.5Q745 212 764.5 258.5Q774.86 283.21 779.72 310.32H779.67Q741.96 356.03 709.84 360Q741.96 363.97 779.67 409.68H779.72Q774.86 436.79 764.5 461.5Q745 508 709.5 542.5Q674 577 625.5 596Q577 615 519 615Z";
const DEPTH = 86;

function extrudedMark() {
  const tokens = OUTLINE.match(/[MQHZ]|-?\d*\.?\d+/g);
  const paths = [];
  let path, x = 0, y = 0;
  const X = v => (v - 519) * .65, Y = v => (360 - v) * .65;
  for (let i = 0; i < tokens.length;) {
    const command = tokens[i++];
    if (command === 'M') {
      path = paths.length ? new THREE.Path() : new THREE.Shape();
      x = +tokens[i++]; y = +tokens[i++]; path.moveTo(X(x), Y(y));
    } else if (command === 'H') {
      x = +tokens[i++]; path.lineTo(X(x), Y(y));
    } else if (command === 'Q') {
      const cx = +tokens[i++], cy = +tokens[i++];
      x = +tokens[i++]; y = +tokens[i++];
      path.quadraticCurveTo(X(cx), Y(cy), X(x), Y(y));
    } else if (command === 'Z') {
      path.closePath(); paths.push(path);
    }
  }
  const shape = paths[0]; shape.holes.push(paths[1]);
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: DEPTH, steps: 1, curveSegments: 28,
    bevelEnabled: true, bevelThickness: 2.1, bevelSize: 2.1, bevelSegments: 5,
  });
  geometry.translate(0, 0, -DEPTH / 2);
  // Consistent, fine grain across the face; independent of the contour's default UVs.
  const position = geometry.attributes.position, uv = geometry.attributes.uv;
  for (const group of geometry.groups) {
    if (group.materialIndex !== 0) continue;
    for (let i = group.start; i < group.start + group.count; i++)
      uv.setXY(i, position.getX(i) / MODEL_WIDTH + .5, position.getY(i) / MODEL_WIDTH + .5);
  }
  uv.needsUpdate = true;
  return geometry;
}

function metalGrain() {
  const size = 512, data = new Uint8Array(size * size * 4);
  let seed = 73031;
  for (let i = 0; i < data.length; i += 4) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const value = 128 + Math.round((seed / 4294967296 - .5) * 94);
    data[i] = value; data[i + 1] = 195 + Math.round(value * .3);
    data[i + 2] = value; data[i + 3] = 255;
  }
  const texture = new THREE.DataTexture(data, size, size);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2, 2);
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.generateMipmaps = true; texture.needsUpdate = true;
  return texture;
}

export function createYodaBronze(renderer) {
  const scene = new THREE.Scene(), studio = new THREE.Scene();
  studio.background = new THREE.Color('#ac9675').multiplyScalar(.55);
  function softbox(x, y, z, width, height, color, intensity) {
    const material = new THREE.MeshBasicMaterial({
      color: new THREE.Color(color).multiplyScalar(intensity), side: THREE.DoubleSide,
    });
    const card = new THREE.Mesh(new THREE.PlaneGeometry(width, height), material);
    card.position.set(x, y, z); card.lookAt(0, 0, 0); studio.add(card);
  }
  // Broad, warm studio sources separated by dark flags make continuous metal reflections.
  softbox(-650, 650, 900, 1250, 1050, '#fff5e4', 3.2);
  softbox(700, 200, 500, 300, 1300, '#f1d7ab', 1.8);
  softbox(80, 1000, -100, 1500, 400, '#fff4df', 2.4);
  softbox(-900, 50, -350, 420, 1200, '#e8c089', 1.5);
  softbox(150, -650, 500, 1100, 180, '#ddbd8b', 1.1);
  softbox(400, 0, 1100, 400, 1250, '#21150c', .45);
  softbox(-350, -100, -1000, 1000, 900, '#dec49c', 1.8);
  softbox(150, 520, -900, 1200, 260, '#fff4dd', 3.4);
  softbox(850, -50, -700, 240, 1100, '#25190e', .6);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const environment = pmrem.fromScene(studio, .035, 1, 3000);
  scene.environment = environment.texture;
  studio.traverse(object => {
    if (object.isMesh) { object.geometry.dispose(); object.material.dispose(); }
  });
  pmrem.dispose();
  const grain = metalGrain();
  const face = new THREE.MeshPhysicalMaterial({
    name: 'Yoda satin Horizon Gold', color: '#e7c089', metalness: 1, roughness: .33,
    roughnessMap: grain, bumpMap: grain, bumpScale: .06,
    envMapIntensity: 1.05, clearcoat: .08, clearcoatRoughness: .28,
    transparent: true,
  });
  const edge = new THREE.MeshPhysicalMaterial({
    name: 'Polished bronze walls and bevel', color: '#c7a16b', metalness: 1,
    roughness: .19, envMapIntensity: 1.15, clearcoat: .25, clearcoatRoughness: .16,
    transparent: true,
  });
  const logo = new THREE.Mesh(extrudedMark(), [face, edge]);
  logo.name = 'Yoda bronze mark'; logo.castShadow = logo.receiveShadow = true;
  scene.add(logo);
  const lightRig = new THREE.Group();
  const key = new THREE.DirectionalLight('#fff3dc', 2.2);
  key.position.set(-550, 700, 1000); key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.bias = -.00015; key.shadow.normalBias = .45;
  const fill = new THREE.DirectionalLight('#e7c089', .45);
  fill.position.set(600, 80, 350);
  lightRig.add(key, key.target, fill, fill.target); scene.add(lightRig);
  let previousScale = -1;
  function syncLighting(scale = 1) {
    lightRig.position.copy(logo.position); lightRig.scale.setScalar(scale);
    if (Math.abs(scale - previousScale) > .001) {
      const camera = key.shadow.camera;
      camera.left = camera.bottom = -440 * scale;
      camera.right = camera.top = 440 * scale;
      camera.near = .1; camera.far = 2400 * scale;
      camera.updateProjectionMatrix();
      key.shadow.normalBias = .45 * scale;
      previousScale = scale;
    }
  }
  syncLighting();
  return {scene, logo, materials: [face, edge], syncLighting, dispose() {
    logo.geometry.dispose(); face.dispose(); edge.dispose(); grain.dispose();
    environment.dispose(); key.shadow.dispose();
  }};
}
