import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";

/**
 * The 3D journey on the home page. One sphere plays every part: the Earth with
 * routes flying to Sri Lanka, then a pearl, then the pearl set in the PEARL logo.
 * Scroll progress (0 to 1) drives everything; STOPS says where each scene holds still.
 */
export type Journey = {
  setProgress(p: number): void;
  /** Where the logo's pearl belongs on the last screen, and the size of its radius, in pixels. */
  setLogo(x: number, y: number, radius: number): void;
  setActive(on: boolean): void;
  dispose(): void;
};

/** [from, to] of each scene's pause. They match the heights of the text blocks in Journey.tsx. */
const STOPS = { hello: [0, 0.03], routes: [0.16, 0.22], island: [0.39, 0.46], pearl: [0.62, 0.71], logo: [0.95, 1] } as const;

const ISLAND = { lat: 7.8, lon: 80.7 };
const COLOMBO = { lat: 6.93, lon: 79.86 };
/** Where the decorative routes start: a spread of cities over every inhabited continent. */
const CITIES = [
  [51.5, -0.1], [48.9, 2.3], [52.5, 13.4], [40.4, -3.7], [59.3, 18.1], [41, 29], [30, 31.2], [-1.3, 36.8], [6.5, 3.4],
  [-26.2, 28], [33.6, -7.6], [25.2, 55.3], [28.6, 77.2], [23.8, 90.4], [27.7, 85.3], [1.35, 103.8], [13.8, 100.5],
  [21, 105.8], [39.9, 116.4], [35.7, 139.7], [37.6, 127], [14.6, 121], [-6.2, 106.8], [-33.9, 151.2], [-36.8, 174.8],
  [40.7, -74], [19.4, -99.1], [4.7, -74.1], [-23.5, -46.6], [-34.6, -58.4], [43.7, -79.4], [37.8, -122.4],
];

const rad = THREE.MathUtils.degToRad;
const seg = (x: number, a: number, b: number) => THREE.MathUtils.smootherstep(x, a, b);
const mix = THREE.MathUtils.lerp;

function onSphere(lat: number, lon: number, r = 1) {
  const a = rad(lat);
  const b = rad(lon);
  return new THREE.Vector3(Math.cos(a) * Math.sin(b) * r, Math.sin(a) * r, Math.cos(a) * Math.cos(b) * r);
}

/** Repeatable random numbers, so the scene looks the same on every visit. */
function random(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
}

/** Smooth repeatable noise on a 2D grid. */
function noise2(x: number, y: number) {
  const cell = (a: number, b: number) => {
    const n = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
    return n - Math.floor(n);
  };
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const u = (x - xi) ** 2 * (3 - 2 * (x - xi));
  const v = (y - yi) ** 2 * (3 - 2 * (y - yi));
  return mix(mix(cell(xi, yi), cell(xi + 1, yi), u), mix(cell(xi, yi + 1), cell(xi + 1, yi + 1), u), v);
}

/** Stylised heights: the central highlands, the Knuckles range and the rock of Sigiriya. */
function elevation(lat: number, lon: number) {
  const hill = (a: number, b: number, size: number, h: number) =>
    h * Math.exp(-((lat - a) ** 2 + (lon - b) ** 2) / (size * size));
  let ridge = 0;
  for (let o = 0, f = 7, a = 0.5; o < 4; o++, f *= 2.1, a *= 0.5) ridge += a * (1 - Math.abs(noise2(lon * f, lat * f) * 2 - 1));
  const high = hill(6.95, 80.75, 0.4, 0.95) + hill(7.45, 80.8, 0.2, 0.6) + hill(6.72, 80.48, 0.26, 0.5) + hill(6.8, 81.05, 0.2, 0.42);
  return high * (0.3 + ridge * 0.95) + hill(7.957, 80.76, 0.035, 0.16) + ridge * 0.07;
}

const NOISE = /* glsl */ `
  float hash(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
  float noise(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
    return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
      mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);}
  float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*noise(p);p=p*2.03+3.1;a*=.5;}return s;}
`;

const POINTS_VERTEX = /* glsl */ `
  attribute vec3 tint; attribute float rnd;
  uniform float uShow, uTime, uSize, uMax, uPixel;
  varying vec3 vTint; varying float vA;
  void main(){
    vec4 mv = modelViewMatrix * vec4(position, 1.);
    gl_Position = projectionMatrix * mv;
    float on = smoothstep(rnd * .75, rnd * .75 + .25, uShow);
    gl_PointSize = min(uSize * uPixel / -mv.z, uMax) * mix(.2, 1., on);
    vTint = tint; vA = on * (.72 + .28 * sin(uTime * (1. + rnd * 2.) + rnd * 60.));
  }`;

const POINTS_FRAGMENT = /* glsl */ `
  varying vec3 vTint; varying float vA; uniform float uSoft;
  void main(){
    float d = length(gl_PointCoord - .5);
    float a = smoothstep(.5, .5 - uSoft, d) * vA;
    if (a < .01) discard;
    gl_FragColor = vec4(vTint, a);
  }`;

function points(positions: number[], tints: number[], size: number, max: number, soft: number, additive = true) {
  const next = random(7);
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("tint", new THREE.Float32BufferAttribute(tints, 3));
  geometry.setAttribute("rnd", new THREE.Float32BufferAttribute(positions.filter((_, i) => i % 3 === 0).map(next), 1));
  const material = new THREE.ShaderMaterial({
    vertexShader: POINTS_VERTEX,
    fragmentShader: POINTS_FRAGMENT,
    uniforms: {
      uShow: { value: 0 }, uTime: { value: 0 }, uSize: { value: size }, uMax: { value: max }, uPixel: { value: 1 }, uSoft: { value: soft },
    },
    transparent: true,
    depthWrite: false,
    blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
  });
  return new THREE.Points(geometry, material);
}

/** The pieces of the logo, in file order. `turn` is how far a petal starts folded, `z` its depth, `slide` where a wave comes from. */
const PIECES = [
  { z: -0.5, turn: 0, slide: 0, delay: 0.05 },
  { z: -0.36, turn: -0.75, slide: 0, delay: 0.12 },
  { z: -0.16, turn: -1.15, slide: 0, delay: 0.2 },
  { z: -0.36, turn: 0.75, slide: 0, delay: 0.12 },
  { z: -0.3, turn: 1.2, slide: 0, delay: 0.26 },
  { z: -0.1, turn: 0.9, slide: 0, delay: 0.2 },
  { z: 0.2, turn: 0, slide: -7, delay: 0.3 },
  { z: 0.25, turn: 0, slide: 5, delay: 0.38 },
  { z: 0.05, turn: 0, slide: 0, delay: 0.3 },
];
/** The pearl in the logo artwork: centre and radius, in its pixels. */
const ART = { x: 604, y: 390, r: 126.5, w: 1161, h: 672 };

export async function createJourney(canvas: HTMLCanvasElement, options: { still: boolean }): Promise<Journey> {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: "high-performance" });
  renderer.toneMapping = THREE.NeutralToneMapping; // true to the logo's own colours
  renderer.toneMappingExposure = 0.92;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.01, 140);
  const phone = window.matchMedia("(max-width: 767px), (pointer: coarse)").matches;

  const load = async (name: string) => {
    const response = await fetch(`/3d/${name}.bin`);
    if (!response.ok) throw new Error(`Could not load ${name}`);
    return response.arrayBuffer();
  };
  const [worldFile, coastFile, logoFile, artwork] = await Promise.all([
    load("world"),
    load("island"),
    load("logo"),
    new THREE.TextureLoader().loadAsync("/3d/logo.webp"),
  ]);
  artwork.colorSpace = THREE.SRGBColorSpace;
  artwork.anisotropy = 8;
  const world = new Int16Array(worldFile);

  // ---------- Light: soft boxes reflected in the pearl, plus a warm key and a teal rim ----------
  const studio = new THREE.Scene();
  studio.background = new THREE.Color("#0a1c2b");
  const box = (color: string, power: number, x: number, y: number, z: number, w: number, h: number) => {
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide }),
    );
    mesh.position.set(x, y, z);
    mesh.lookAt(0, 0, 0);
    studio.add(mesh);
  };
  box("#fff3df", 5, -5, 6, 5, 6, 5);
  box("#ffc2b4", 2.4, 7, 1, 2, 3, 7);
  box("#5fd6d0", 3, -7, -1, -2, 3, 7);
  box("#c9b6ff", 2, 0, 7, -6, 9, 3);
  box("#ffd9c4", 1.4, 0, -7, 2, 8, 5);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const environment = pmrem.fromScene(studio, 0.16).texture;
  scene.environment = environment;
  const key = new THREE.DirectionalLight("#fff0da", 0.9);
  key.position.set(-3, 4, 4);
  const rim = new THREE.DirectionalLight("#58d0cf", 0.9);
  rim.position.set(4, 1, -4);
  scene.add(key, rim);

  // ---------- Sky and stars ----------
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(60, 48, 32),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: { uDawn: { value: 0 }, uTime: { value: 0 } },
      vertexShader: `varying vec3 vP; void main(){vP=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `${NOISE}
        varying vec3 vP; uniform float uDawn,uTime;
        void main(){
          vec3 p=normalize(vP); float n=fbm(p*2.3+vec3(0.,uTime*.006,0.)); float m=fbm(p*4.6+n*2.);
          float band=exp(-pow((p.y*.8+p.x*.45)*2.4,2.));
          vec3 c=mix(vec3(.004,.013,.026),vec3(.008,.035,.06),n);
          c+=band*pow(m,2.2)*(vec3(.16,.05,.2)+vec3(.0,.12,.16)*n)*.62;
          float h=exp(-abs(p.y+.03)*6.);
          vec3 glow=mix(vec3(.5,.11,.16),vec3(1.,.42,.2),exp(-abs(p.x)*2.2));
          c+=uDawn*h*glow*.2;
          float curtain=smoothstep(.35,.85,fbm(vec3(p.x*2.6,p.y*.9,p.z*1.4)+vec3(uTime*.012,0.,0.)))*smoothstep(.0,.14,p.y)*smoothstep(.6,.12,p.y);
          c+=uDawn*curtain*vec3(.02,.2,.2)*.7;
          gl_FragColor=vec4(c,1.);
        }`,
    }),
  );
  scene.add(sky);

  const next = random(42);
  const starPositions: number[] = [];
  const starTints: number[] = [];
  for (let i = 0; i < (phone ? 1400 : 2800); i++) {
    const v = new THREE.Vector3(next() - 0.5, next() - 0.5, next() - 0.5).normalize().multiplyScalar(45);
    starPositions.push(v.x, v.y, v.z);
    const warm = next();
    const power = 0.35 + next() * next() * 1.3;
    starTints.push(power, power * (0.85 + warm * 0.1), power * (1.1 - warm * 0.35));
  }
  const stars = points(starPositions, starTints, 0.16, 5, 0.45);
  scene.add(stars);

  // ---------- The sphere: pearl and Earth ----------
  const globe = new THREE.Group();
  globe.rotation.order = "XYZ";
  scene.add(globe);
  const skin = new THREE.MeshPhysicalMaterial({ clearcoat: 1, clearcoatRoughness: 0.3, iridescenceIOR: 1.45 });
  const ball = new THREE.Mesh(new THREE.SphereGeometry(1, 128, 96), skin);
  scene.add(ball);
  const PEARL = { color: new THREE.Color("#fffaf8"), sheen: new THREE.Color("#ffc4cf") };
  const OCEAN = { color: new THREE.Color("#031c30"), sheen: new THREE.Color("#1c6f96") };
  Object.assign(skin, { iridescenceThicknessMinimum: 180, iridescenceThicknessMaximum: 420 });
  const lustre = { value: 1 };
  skin.onBeforeCompile = (shader) => {
    shader.uniforms.uLustre = lustre;
    shader.fragmentShader = `uniform float uLustre;\n${shader.fragmentShader}`.replace(
      "#include <emissivemap_fragment>",
      `#include <emissivemap_fragment>
      float facing = saturate(dot(normal, normalize(vViewPosition)));
      vec3 bands = .5 + .5 * cos(6.2832 * (vec3(.0, .36, .62) + facing * 1.15 + normal.y * .22));
      totalEmissiveRadiance += uLustre * (bands * pow(1. - facing, 1.1) * .2 + vec3(.2, .2, .215));`,
    );
  };
  skin.sheen = 1;
  skin.sheenRoughness = 0.5;

  const halo = new THREE.Mesh(
    new THREE.SphereGeometry(1.2, 64, 48),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: { uColor: { value: new THREE.Color() }, uPower: { value: 1 } },
      vertexShader: `varying vec3 vN,vV; void main(){vec4 m=modelViewMatrix*vec4(position,1.);vN=normalize(normalMatrix*normal);vV=normalize(-m.xyz);gl_Position=projectionMatrix*m;}`,
      fragmentShader: `varying vec3 vN,vV; uniform vec3 uColor; uniform float uPower;
        void main(){float f=max(0.,-dot(vN,vV));gl_FragColor=vec4(uColor*pow(f,3.6)*uPower,1.);}`,
    }),
  );
  scene.add(halo);

  // Land, in points of light
  const landPositions: number[] = [];
  const landTints: number[] = [];
  const teal = new THREE.Color("#4fd0c6");
  const gold = new THREE.Color("#ffca6b");
  const coral = new THREE.Color("#ff8a6b");
  const c = new THREE.Color();
  const home = onSphere(ISLAND.lat, ISLAND.lon);
  for (let i = 0; i < world.length; i += 2) {
    const v = onSphere(world[i] / 100, world[i + 1] / 100, 1.004);
    landPositions.push(v.x, v.y, v.z);
    const near = Math.exp(-v.distanceTo(home) * 1.5);
    c.copy(teal).lerp(next() > 0.8 ? gold : coral, Math.min(1, near * 0.8 + (next() > 0.9 ? 0.7 : 0)));
    landTints.push(c.r * 0.62, c.g * 0.62, c.b * 0.62);
  }
  const land = points(landPositions, landTints, 0.0125, phone ? 9 : 8, 0.16, false);
  globe.add(land);

  // Sri Lanka, as a glowing relief map. The file holds the distance to the coast on a small grid.
  const grid = { w: 250, h: 408, west: 79.5, east: 82.1, south: 5.75, north: 10 };
  const coast = new Uint8Array(coastFile);
  const coastMap = new THREE.DataTexture(coast, grid.w, grid.h, THREE.RedFormat);
  coastMap.unpackAlignment = 1;
  coastMap.magFilter = coastMap.minFilter = THREE.LinearFilter;
  coastMap.needsUpdate = true;
  const reliefGeometry = new THREE.PlaneGeometry(1, 1, 170, 278);
  const heights = new Float32Array(reliefGeometry.attributes.position.count);
  const vertexUv = reliefGeometry.attributes.uv as THREE.BufferAttribute;
  for (let i = 0; i < heights.length; i++) {
    const u = vertexUv.getX(i);
    const v = 1 - vertexUv.getY(i); // the file starts in the north
    vertexUv.setY(i, v);
    const lat = mix(grid.north, grid.south, v);
    const lon = mix(grid.west, grid.east, u);
    const shore = coast[Math.min(grid.h - 1, Math.round(v * grid.h)) * grid.w + Math.min(grid.w - 1, Math.round(u * grid.w))] / 255;
    const height = elevation(lat, lon) * seg(shore, 0.5, 0.8) + seg(shore, 0.46, 0.56) * 0.06;
    heights[i] = height;
    const at = onSphere(lat, lon, 1.0006 + height * 0.0078);
    reliefGeometry.attributes.position.setXYZ(i, at.x, at.y, at.z);
  }
  reliefGeometry.setAttribute("height", new THREE.BufferAttribute(heights, 1));
  reliefGeometry.computeVertexNormals();
  const relief = new THREE.Mesh(
    reliefGeometry,
    new THREE.ShaderMaterial({
      transparent: true,
      side: THREE.DoubleSide,
      uniforms: { uCoast: { value: coastMap }, uShow: { value: 0 }, uTime: { value: 0 } },
      vertexShader: `attribute float height; varying float vH; varying vec2 vUv; varying vec3 vN;
        void main(){vH=height;vUv=uv;vN=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying float vH; varying vec2 vUv; varying vec3 vN; uniform sampler2D uCoast; uniform float uShow,uTime;
        void main(){
          float d=texture2D(uCoast,vUv).r-.5; float aa=max(fwidth(d),.002);
          float land=smoothstep(-aa,aa,d);
          float glow=exp(-max(0.,-d)*13.)*(1.-land)*.34;
          vec3 up=normalize(vec3(.976,.136,.16)), n=normalize(vN); if(dot(n,up)<0.)n=-n;
          float light=.34+.95*pow(max(0.,dot(n,normalize(up*.8+vec3(-.16,.55,-.6)))),1.35);
          vec3 c=mix(vec3(.006,.085,.06),vec3(.03,.16,.05),smoothstep(.07,.2,vH));
          c=mix(c,vec3(.34,.24,.05),smoothstep(.22,.52,vH)); c=mix(c,vec3(.95,.66,.36),smoothstep(.52,.95,vH));
          c*=light*1.35;
          float k=vH*22.; float line=1.-smoothstep(0.,max(fwidth(k)*1.3,.0005),abs(fract(k)-.5)); c+=vec3(.2,.6,.45)*line*.09*smoothstep(.1,.2,vH);
          c+=vec3(.2,.9,.8)*exp(-max(d,0.)*70.)*land*.4;
          float sweep=smoothstep(.04,0.,abs(vUv.y-fract(uTime*.09)*1.4)); c+=vec3(.2,.6,.55)*sweep*.3*land;
          float a=max(land,glow)*uShow; if(a<.004)discard;
          gl_FragColor=vec4(mix(vec3(.04,.5,.5),c,land),a);
        }`,
    }),
  );
  relief.renderOrder = 1;
  globe.add(relief);

  // Rings spreading from the island
  const beacon = new THREE.Group();
  beacon.position.copy(home).multiplyScalar(1.0008);
  beacon.lookAt(home.clone().multiplyScalar(2));
  const ringMaterial = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: { uTime: { value: 0 }, uShow: { value: 0 } },
    vertexShader: `varying vec2 vP; void main(){vP=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec2 vP; uniform float uTime,uShow;
      void main(){float d=length(vP)/.14; float w=fract(d*4.-uTime*.22);
        float a=smoothstep(.0,.02,w)*smoothstep(.06,.02,w)*smoothstep(1.,.35,d)*smoothstep(.12,.34,d);
        gl_FragColor=vec4(vec3(.3,.95,.9)*a*uShow*.12,1.);}`,
  });
  beacon.add(new THREE.Mesh(new THREE.CircleGeometry(0.14, 64), ringMaterial));
  globe.add(beacon);

  // Routes
  const routes = new THREE.Group();
  const end = onSphere(COLOMBO.lat, COLOMBO.lon, 1.003);
  const routeUniforms = { uTime: { value: 0 }, uShow: { value: 0 } };
  CITIES.forEach(([lat, lon], i) => {
    const start = onSphere(lat, lon, 1.003);
    const angle = start.angleTo(end);
    const axis = start.clone().cross(end).normalize();
    const path = Array.from({ length: 33 }, (_, k) => {
      const t = k / 32;
      return start.clone().applyAxisAngle(axis, angle * t).multiplyScalar(1 + Math.sin(Math.PI * t) * (0.06 + angle * 0.16));
    });
    const tube = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(path), 72, 0.0028, 6);
    const tint = i % 3 ? (i % 2 ? gold : coral) : teal;
    routes.add(
      new THREE.Mesh(
        tube,
        new THREE.ShaderMaterial({
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
          uniforms: { ...routeUniforms, uTint: { value: tint }, uSeed: { value: (i * 0.618) % 1 } },
          vertexShader: `varying float vU; void main(){vU=uv.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
          fragmentShader: `varying float vU; uniform float uTime,uShow,uSeed; uniform vec3 uTint;
            void main(){float head=fract(uTime*.13+uSeed)*1.5; float tail=head-vU;
              float a=step(0.,tail)*exp(-tail*4.5)*.7+.07; a+=smoothstep(.02,0.,abs(tail))*.6;
              gl_FragColor=vec4(uTint*a*uShow,1.);}`,
        }),
      ),
    );
  });
  globe.add(routes);

  // ---------- The logo, cut into rounded pieces, with its reflection in the sea ----------
  const logoHead = new Uint16Array(logoFile, 0, 1 + PIECES.length * 2);
  let offset = logoHead.byteLength;
  const sizes = PIECES.map((_, i) => ({ vertices: logoHead[1 + i * 2], indices: logoHead[2 + i * 2] }));
  const vertexData = sizes.map(({ vertices }) => {
    const part = new Int16Array(logoFile, offset, vertices * 3);
    offset += part.byteLength;
    return part;
  });
  const shapes = sizes.map(({ indices }, i) => {
    const index = new Uint16Array(logoFile, offset, indices);
    offset += index.byteLength;
    const raw = vertexData[i];
    const position = new Float32Array(raw.length);
    const uv = new Float32Array((raw.length / 3) * 2);
    for (let k = 0, j = 0; k < raw.length; k += 3, j += 2) {
      const ax = raw[k] / 10;
      const ay = raw[k + 1] / 10;
      position[k] = (ax - ART.x) / ART.r;
      position[k + 1] = (ART.y - ay) / ART.r;
      position[k + 2] = raw[k + 2] / 100 / ART.r + PIECES[i].z;
      uv[j] = ax / ART.w;
      uv[j + 1] = 1 - ay / ART.h;
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(position, 3));
    geometry.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
    geometry.setIndex(new THREE.BufferAttribute(index, 1));
    geometry.computeVertexNormals();
    return geometry;
  });
  const enamel = new THREE.MeshPhysicalMaterial({
    map: artwork,
    emissiveMap: artwork,
    emissive: new THREE.Color("#ffffff"),
    emissiveIntensity: 0.5,
    color: new THREE.Color("#9a9a9a"),
    side: THREE.DoubleSide,
    roughness: 0.4,
    clearcoat: 0.5,
    clearcoatRoughness: 0.25,
    envMapIntensity: 0.5,
  });
  const water = enamel.clone();
  water.emissiveIntensity = 1.25;
  water.color.set("#ffffff");
  const pieces: { mesh: THREE.Mesh; piece: (typeof PIECES)[number] }[] = [];
  const makeLogo = () => {
    const group = new THREE.Group();
    shapes.forEach((shape, i) => {
      const mesh = new THREE.Mesh(shape, i > 5 ? water : enamel);
      group.add(mesh);
      pieces.push({ mesh, piece: PIECES[i] });
    });
    return group;
  };
  const SEA = -2.4;
  const logo = makeLogo();
  const mirror = makeLogo();
  mirror.add(new THREE.Mesh(ball.geometry, skin));
  mirror.scale.y = -1;
  mirror.position.y = SEA * 2;
  scene.add(logo, mirror);

  const sea = new THREE.Mesh(
    new THREE.CircleGeometry(46, 96),
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { uTime: { value: 0 }, uShow: { value: 0 } },
      vertexShader: `varying vec3 vW; void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
      fragmentShader: `${NOISE}
        varying vec3 vW; uniform float uTime,uShow;
        float wave(vec2 p){float r=length(p);
          return noise(vec3(p*1.5,uTime*.3))*.2+noise(vec3(p*4.+4.,uTime*.5))*.1+noise(vec3(p*11.,uTime*.9))*.04
            +sin(r*7.-uTime*1.5)*.05*exp(-r*.28);}
        void main(){
          vec2 p=vW.xz; float e=.02; float h=wave(p);
          vec3 n=normalize(vec3(h-wave(p+vec2(e,0.)),e*2.6,h-wave(p+vec2(0.,e))));
          vec3 v=normalize(cameraPosition-vW); float f=pow(1.-max(0.,dot(n,v)),4.);
          float r=length(p);
          vec3 refl=reflect(-v,n);
          vec3 c=mix(vec3(.004,.026,.042),vec3(.03,.11,.14),f);
          c+=vec3(1.,.42,.24)*pow(max(0.,dot(refl,normalize(vec3(0.,.1,-1.)))),42.)*.55;
          c+=vec3(.2,.75,.75)*pow(max(0.,dot(refl,normalize(vec3(.6,.35,-.7)))),90.)*.16;
          c+=vec3(1.,.55,.42)*exp(-r*.75)*(.04+.2*pow(h,3.));
          float far=smoothstep(34.,9.,r);
          gl_FragColor=vec4(c,uShow*far*mix(.8,.95,smoothstep(2.,9.,r)));
        }`,
    }),
  );
  sea.rotation.x = -Math.PI / 2;
  sea.position.y = SEA;
  sea.renderOrder = 2;
  scene.add(sea);

  const motePositions: number[] = [];
  const moteTints: number[] = [];
  for (let i = 0; i < 260; i++) {
    const a = next() * Math.PI * 2;
    const r = 5.5 + next() * 7;
    motePositions.push(Math.cos(a) * r, SEA + 0.1 + next() * 4, Math.sin(a) * r);
    moteTints.push(1, 0.72 + next() * 0.15, 0.42);
  }
  const motes = points(motePositions, moteTints, 0.035, 9, 0.5);
  motes.renderOrder = 3;
  scene.add(motes);

  // ---------- Finish: glow and tone ----------
  const target = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: phone ? 2 : 4 });
  const composer = new EffectComposer(renderer, target);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.16, 0.6, 0.95);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());

  // ---------- Camera ----------
  // The camera always circles a point that stays on screen: Sri Lanka (which faces it, at z = 1)
  // until the last scene, then the heart of the pearl. So it never drifts over open sea.
  type Shot = { stop: readonly [number, number]; pivot: number; from: THREE.Vector3; far: number; x: number; y: number };
  const shot = (stop: Shot["stop"], pivot: number, from: number[], far: number, x: number, y: number): Shot => ({
    stop, pivot, from: new THREE.Vector3(...from).normalize(), far, x, y,
  });
  let shots: Shot[] = [];
  let detail = 1;
  let logoSpot: { x: number; y: number; radius: number } | undefined;
  const resize = () => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    const ratio = Math.max(Math.min(1, window.devicePixelRatio), Math.min(window.devicePixelRatio, phone ? 1.75 : 2) * detail);
    renderer.setPixelRatio(ratio);
    renderer.setSize(w, h, false);
    composer.setPixelRatio(ratio);
    composer.setSize(w, h);
    camera.aspect = w / h;
    const tall = camera.aspect < 0.9;
    const half = Math.tan(rad(camera.fov / 2));
    for (const p of [land, stars, motes]) p.material.uniforms.uPixel.value = (h * ratio) / (2 * half);
    const spot = logoSpot ?? { x: w / 2, y: h * 0.4, radius: h * 0.07 };
    const last = shot(STOPS.logo, 0, [0, 0, 1], h / (2 * half * spot.radius), spot.x / w - 0.5, spot.y / h - 0.5);
    // x and y shift the subject across the screen, as a share of its size, to leave room for the words
    shots = tall
      ? [
          shot(STOPS.hello, 1, [0, 0, 1], 5.8, 0, -0.14),
          shot(STOPS.routes, 1, [0, 0, 1], 4.8, 0, -0.14),
          shot(STOPS.island, 1, [0.1, -0.9, 1], 0.185, 0, -0.16),
          shot(STOPS.pearl, 1, [0, 0, 1], 5, 0, -0.16),
          last,
        ]
      : [
          shot(STOPS.hello, 1, [0, 0, 1], 3.1, 0.21, 0.03),
          shot(STOPS.routes, 1, [0, 0, 1], 2.5, -0.22, 0.03),
          shot(STOPS.island, 1, [0.1, -0.9, 1], 0.135, -0.2, 0.02),
          shot(STOPS.pearl, 1, [0, 0, 1], 2.7, -0.2, 0.03),
          last,
        ];
  };

  let wanted = 0;
  let p = options.still ? 1 : 0;
  let time = 0;
  const look = new THREE.Vector3();
  const from = new THREE.Vector3();
  const tint = new THREE.Color();

  const draw = () => {
    const i = Math.max(0, Math.min(shots.length - 2, shots.findLastIndex((s) => s.stop[0] <= p)));
    const a = shots[i];
    const b = shots[i + 1];
    const t = seg(p, a.stop[1], b.stop[0]);
    // Tilting happens only while close to the island
    const tilt = i === 1 ? seg(t, 0.62, 1) : i === 2 ? seg(t, 0, 0.35) : t;
    from.copy(a.from).lerp(b.from, tilt).normalize();
    look.set(0, 0, mix(a.pivot, b.pivot, t));
    const far = Math.exp(mix(Math.log(a.far), Math.log(b.far), t));
    const x = mix(a.x, b.x, t);
    const y = mix(a.y, b.y, t);
    camera.position.copy(look).addScaledVector(from, far);
    camera.lookAt(look);
    sky.position.copy(camera.position);
    stars.position.copy(camera.position);
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    camera.setViewOffset(w, h, -x * w, -y * h, w, h);

    const earth = 1 - seg(p, 0.5, 0.61);
    const built = seg(p, 0.73, 0.95);
    const close = seg(p, 0.27, 0.38) * (1 - seg(p, 0.48, 0.56));

    // The Earth turns until Sri Lanka faces the camera, before the camera starts to move in
    const turn = mix(-0.5, 0, seg(p, 0.03, 0.2));
    globe.rotation.y = -rad(ISLAND.lon) + turn + Math.sin(time * 0.12) * 0.08 * (1 - seg(p, 0.08, 0.2));
    globe.rotation.x = rad(ISLAND.lat);
    globe.visible = earth > 0.002;

    skin.color.copy(PEARL.color).lerp(OCEAN.color, earth);
    skin.sheenColor.copy(PEARL.sheen).lerp(OCEAN.sheen, earth);
    skin.roughness = mix(0.36, 0.72, earth);
    skin.iridescence = mix(1, 0.15, earth);
    skin.clearcoat = 1 - earth;
    lustre.value = 1 - earth;
    skin.envMapIntensity = mix(0.6, 0.4, earth) * (1 - close * 0.6);
    key.intensity = mix(0.55, 0.5, earth) * (1 - close * 0.9);
    rim.intensity = mix(0, 1.4, earth) * (1 - close);
    halo.material.uniforms.uColor.value.copy(tint.set("#ffb9a2")).lerp(c.set("#37c6cf"), earth);
    halo.material.uniforms.uPower.value = mix(0.5, 1, earth) * (1 - built * 0.7) * (1 - close);

    land.material.uniforms.uShow.value = earth;
    relief.material.uniforms.uShow.value = earth;
    routeUniforms.uShow.value = earth * (1 - seg(p, 0.2, 0.29));
    ringMaterial.uniforms.uShow.value = earth;

    logo.visible = mirror.visible = sea.visible = motes.visible = built > 0.001;
    for (const { mesh, piece } of pieces) {
      const k = seg(built, piece.delay, piece.delay + 0.6);
      mesh.scale.setScalar(Math.max(0.001, piece.slide ? 0.6 + k * 0.4 : k));
      mesh.rotation.z = piece.turn * (1 - k);
      mesh.position.x = piece.slide * (1 - k) * 2;
    }
    // A slow breath, small enough to keep the logo lined up with its name
    logo.rotation.y = mirror.rotation.y = Math.sin(time * 0.35) * 0.05 * built;
    ball.rotation.y = time * 0.05;
    halo.position.copy(ball.position);
    sky.material.uniforms.uDawn.value = seg(p, 0.72, 0.9);
    sea.material.uniforms.uShow.value = seg(built, 0, 0.5);
    motes.material.uniforms.uShow.value = seg(built, 0.3, 1) * 0.7;
    stars.material.uniforms.uShow.value = 1;

    for (const m of [land, relief, stars, motes, sky, sea]) m.material.uniforms.uTime.value = time;
    routeUniforms.uTime.value = ringMaterial.uniforms.uTime.value = time;
    composer.render();
  };

  let frame = 0;
  let active = true;
  let last = performance.now();
  // Draws fewer pixels when the device cannot keep up, so scrolling stays smooth on a modest phone
  let watched = 0;
  let spent = 0;
  const keepUp = (ms: number) => {
    if (ms > 250) return; // a pause, not a slow frame
    watched++;
    if (watched > 20) spent += ms; // the first frames also prepare the scene
    if (watched < 60) return;
    if (spent / 40 > 24 && detail > 0.65) {
      detail *= 0.8;
      resize();
    }
    watched = spent = 0;
  };
  const loop = (now: number) => {
    keepUp(now - last);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    time += dt;
    p += (wanted - p) * (1 - Math.exp(-dt * 3.2));
    draw();
    frame = active && !document.hidden ? requestAnimationFrame(loop) : 0;
  };
  const wake = () => {
    if (options.still || frame || !active || document.hidden) return;
    last = performance.now();
    frame = requestAnimationFrame(loop);
  };
  const observer = new ResizeObserver(() => {
    resize();
    if (options.still) draw();
  });
  resize();
  observer.observe(canvas);
  document.addEventListener("visibilitychange", wake);
  if (options.still) {
    time = 2;
    draw();
  } else wake();

  return {
    setProgress: (value) => void (wanted = value),
    setLogo(x, y, radius) {
      logoSpot = { x, y, radius };
      resize();
      if (options.still) draw();
    },
    setActive(on) {
      active = on;
      wake();
    },
    dispose() {
      active = false;
      cancelAnimationFrame(frame);
      observer.disconnect();
      document.removeEventListener("visibilitychange", wake);
      scene.traverse((o) => {
        if (!(o instanceof THREE.Mesh || o instanceof THREE.Points)) return;
        o.geometry.dispose();
        (o.material as THREE.Material).dispose();
      });
      environment.dispose();
      pmrem.dispose();
      composer.dispose();
      target.dispose();
      renderer.dispose();
    },
  };
}
