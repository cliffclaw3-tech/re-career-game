// Lifelike people: skinned bodies, mocap clips, lip sync, blinking, gaze and expression.
import * as THREE from 'three';
// packed files: every texture arrives inside a JSON pack and is served to three.js from memory
const packed = new Map(); THREE.DefaultLoadingManager.setURLModifier((u) => packed.get(u) || u);
export const unpack = (dir, t) => { for (const [n, d] of Object.entries(t || {})) packed.set(dir + n, URL.createObjectURL(new Blob([buf(d)], { type: n.endsWith('png') ? 'image/png' : 'image/webp' }))); };
const TL = new THREE.TextureLoader();
export const buf = (s) => { const b = atob(s), a = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a.buffer; };
export const tex = (u, srgb, rep) => { const t = TL.load(u); t.flipY = false; if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
const nm = (s) => s.replace(/[ .]/g, '_');
const jcache = {}; const jbody = (n) => jcache[n] ??= jget(`av/${n}.json`).then((j) => { unpack('av/', j.tex); delete j.tex; return j; });
const jget = async (u) => { const r = await fetch(u); if (!r.ok) throw new Error(u + ' ' + r.status); return r.json(); };

const clipSets = {};
export function loadClips(g) {
  return clipSets[g] ??= jget(`an/${g}.json`).then((j) => {
    const B = buf(j.b64), n = j.bones.length, w = n * 4 + 3, out = {};
    for (const [k, c] of Object.entries(j.clips)) {
      const a = new Int16Array(B, c.o, c.f * w), T = Float32Array.from({ length: c.f }, (_, i) => i * c.d / (c.f - 1));
      const P = new Float32Array(c.f * 3), dz = (a[(c.f - 1) * w + 2] - a[2]) / 8000, dx = (a[(c.f - 1) * w] - a[0]) / 8000;
      const loco = c.s > .5;
      for (let i = 0; i < c.f; i++) { const u = i / (c.f - 1); P[i * 3] = a[i * w] / 8000 - (loco ? dx * u : 0); P[i * 3 + 1] = a[i * w + 1] / 8000; P[i * 3 + 2] = a[i * w + 2] / 8000 - (loco ? dz * u : 0); }
      const tr = [new THREE.VectorKeyframeTrack('Bip01.position', T, P)];
      for (let b = 0; b < n; b++) { const q = new Float32Array(c.f * 4); for (let i = 0; i < c.f; i++) for (let e = 0; e < 4; e++) q[i * 4 + e] = a[i * w + 3 + b * 4 + e] / 32767; tr.push(new THREE.QuaternionKeyframeTrack(nm(j.bones[b]) + '.quaternion', T, q)); }
      out[k] = new THREE.AnimationClip(k, c.d, tr); out[k].speed = c.s;
    }
    return out;
  });
}

const EMO = {
  neutral: { smile: .06 }, smile: { smile: .85, cheekSq: .5, browOut: .15 }, happy: { smile: 1.35, cheekSq: .9, browOut: .4, squint: .2 },
  serious: { browDown: .3, press: .18 }, curious: { browOut: .6, browIn: .35, smile: .12 }, sad: { browIn: .8, frown: .45, lookD: .1 },
  worried: { browIn: .75, browDown: .2, frown: .28 }, angry: { browDown: 1, sneer: .4, squint: .45, frown: .3 }, frown: { browDown: .6, frown: .5, press: .1 }, thinking: { browOut: .25, browDown: .15, press: .35, lookU: .2 },
};
const TALK = { angry: ['gestic_talk_angry_01'], frown: ['gestic_talk_neutral_02', 'gestic_talk_angry_01'], sad: ['gestic_talk_sad_01'], worried: ['gestic_talk_nervous_01'], happy: ['gestic_talk_excited_01', 'gestic_talk_relaxed_01'], def: ['gestic_talk_neutral_01', 'gestic_talk_neutral_02', 'gestic_talk_neutral_03', 'gestic_talk_relaxed_01'] };
const REACT = { happy: 'gestic_listen_accept_01', smile: 'gestic_listen_accept_02', angry: 'gestic_listen_deny_01', frown: 'gestic_listen_deny_02', curious: 'gestic_listen_accept_02', worried: 'gestic_shrug_01', thinking: 'gestic_thoughtful_01' };
export const VIS = ['sil', 'PP', 'FF', 'TH', 'DD', 'KK', 'CH', 'SS', 'nn', 'RR', 'aa', 'E', 'I', 'O', 'U'];

const skinPatch = (m, skin) => {
  m.onBeforeCompile = (s) => {
    s.fragmentShader = s.fragmentShader.replace('#include <roughnessmap_fragment>', `float roughnessFactor = roughness;
      #ifdef USE_ROUGHNESSMAP
        roughnessFactor = clamp(roughness - texture2D(roughnessMap, vRoughnessMapUv).g * ${skin ? '.55' : '.75'}, .28, 1.);
      #endif`);
    if (m.userData.skin) { s.uniforms.skinK = m.userData.skin; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 skinK;').replace('#include <map_fragment>', '#include <map_fragment>\n#ifdef USE_ROUGHNESSMAP\n diffuseColor.rgb*=mix(vec3(1.),skinK,smoothstep(.25,.7,texture2D(roughnessMap,vRoughnessMapUv).b));\n#endif'); }
    if (skin) s.fragmentShader = s.fragmentShader.replace('#include <lights_physical_pars_fragment>', THREE.ShaderChunk.lights_physical_pars_fragment.replace(
      'reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );',
      // light bleeds past the shadow line, red furthest: cheap subsurface scattering
      'vec3 wrp = vec3(.34, .13, .07); vec3 sss = clamp((dot(geometryNormal, directLight.direction) + wrp) / (1. + wrp), 0., 1.); reflectedLight.directDiffuse += sss * directLight.color * BRDF_Lambert( material.diffuseColor );'));
  };
  m.customProgramCacheKey = () => 'ppl' + skin + !!m.userData.skin;
  return m;
};

const v = new THREE.Vector3(), v2 = new THREE.Vector3(), q = new THREE.Quaternion(), q2 = new THREE.Quaternion(), qi = new THREE.Quaternion(), ax = new THREE.Vector3(), M = new THREE.Matrix4();

const PG = new THREE.SphereGeometry(1, 20, 14), PLUG = { Male_Adult_08: 0xd4d0c8, Custom_01: 0xd4d0c8, Male_Adult_12: 0xdedbd4, Male_Adult_13: 0x5d3f38, Male_Adult_05: 0x4d5a36, Female_Adult_14: 0x241c1c };
// a fuller build, worked out in the bind pose so it applies to every outfit alike; k = 0 leaves the body as it was made
const lerpT = (T, z) => { for (let i = 1; i < T.length; i++) if (z >= T[i][0]) { const a = T[i - 1], b = T[i], u = Math.min(1, Math.max(0, (z - b[0]) / (a[0] - b[0]))), s = u * u * (3 - 2 * u); return b[1] + (a[1] - b[1]) * s; } return T[T.length - 1][1]; };
const FT = [[1.47, 0], [1.40, .3], [1.30, .72], [1.18, .95], [1.04, 1.1], [.93, 1.05], [.8, .95]], FL = [[.95, 1], [.75, 1], [.5, .72], [.3, .5], [.1, .1], [0, 0]];
function shape(P, J, W, names, k) {
  if (!k) return P; const arm = names.map((n) => /Arm|Forearm|Hand|Finger/i.test(n) ? 1 : 0), O = P.slice(), S = [.172, .061, 1.38], E = [.359, .063, 1.21], H = [.524, -.031, 1.063];
  for (let i = 0, v = 0; i < O.length; i += 3, v += 4) {
    const x = P[i], y = P[i + 1], z = P[i + 2], s = x < 0 ? -1 : 1; let a = 0, t = 0; for (let e = 0; e < 4; e++) { a += W[v + e] * arm[J[v + e]]; t += W[v + e]; } a /= t || 1;
    const f = lerpT(FT, z); let X = x * (1 + k * .4 * f), Y = .02 + (y - .02) * (1 + k * (y < .02 ? .52 : .4) * f), Z = z;
    if (z < .95) { const g = lerpT(FL, z), cx = s * (.095 - .02 * (1 - g)), lx = cx * (1 + k * .3 * g) + (x - cx) * (1 + k * .42 * g), ly = .015 + (y - .015) * (1 + k * .4 * g), u = Math.min(1, (.95 - z) / .17), m = u * u * (3 - 2 * u); X += (lx - X) * m; Y += (ly - Y) * m; }
    if (a > .001) { let best = 9, C = null, tt = 0; [[S, E, 0], [E, H, 1]].forEach(([A, B, q]) => { const d = [s * (B[0] - A[0]), B[1] - A[1], B[2] - A[2]], u = Math.max(0, Math.min(1, ((x - s * A[0]) * d[0] + (y - A[1]) * d[1] + (z - A[2]) * d[2]) / (d[0] ** 2 + d[1] ** 2 + d[2] ** 2))), c = [s * A[0] + d[0] * u, A[1] + d[1] * u, A[2] + d[2] * u], D = Math.hypot(x - c[0], y - c[1], z - c[2]); if (D < best) best = D, C = c, tt = q + u; }); const g = 1 + k * .42 * Math.max(0, 1 - Math.max(0, tt - .9) / 1.0) ** .8; X += (C[0] + (x - C[0]) * g - X) * a; Y += (C[1] + (y - C[1]) * g - Y) * a; Z += (C[2] + (z - C[2]) * g - Z) * a; }
    O[i] = X; O[i + 1] = Y; O[i + 2] = Z;
  }
  return O;
}
const clampK = (v) => Math.max(.2, Math.min(4, v));

// tortoiseshell with a little gold for the nose ring, drawn rather than downloaded
let FM; const framesMat = () => { if (FM) return FM; const c = document.createElement('canvas'); c.width = 8; c.height = 1; const g = c.getContext('2d'); g.fillStyle = '#34160f'; g.fillRect(0, 0, 4, 1); g.fillStyle = '#d9ae62'; g.fillRect(4, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; return FM = new THREE.MeshStandardMaterial({ map: t, roughness: .25 }); };
export class Person {
  static async make(model, g) {
    const [j, clips] = await Promise.all([jbody(model), loadClips(g)]);
    return new Person(model, g, j, clips);
  }
  constructor(model, g, j, clips) {
    this.model = this.outfit = model; this.build = Person.build?.[model] ?? j.build ?? 0; this.skinH = j.skinH; this.g = g; this.squint = /^Custom_0[12]/.test(model) ? .2 : model === 'Custom_03' ? .13 : 0; this.clips = clips; this.root = new THREE.Group(); const B = buf(j.b64);
    this.bones = j.bones.map((b) => { const o = new THREE.Bone(); o.name = nm(b.n); o.position.fromArray(b.t); o.quaternion.fromArray(b.q); return o; });
    j.bones.forEach((b, i) => (b.p >= 0 ? this.bones[b.p] : this.root).add(this.bones[i]));
    this.b = Object.fromEntries(this.bones.map((o) => [o.name, o]));
    const inv = j.joints.map((_, i) => new THREE.Matrix4().fromArray(j.ibm, i * 16));
    // the exported node pose is not the bind pose: rebuild local transforms from the bind matrices
    const W = new Map(); j.joints.forEach((i, k) => W.set(i, inv[k].clone().invert()));
    j.bones.forEach((b, i) => { const w = W.get(i), pw = W.get(b.p); if (!w) return; const L = pw ? pw.clone().invert().multiply(w) : b.p < 0 ? w.clone() : null; if (L) L.decompose(this.bones[i].position, this.bones[i].quaternion, this.bones[i].scale); });
    this.skel = new THREE.Skeleton(j.joints.map((i) => this.bones[i]), inv);
    this.mi = Object.fromEntries(j.morphs.map((n, i) => [n, i])); this.mw = new Float32Array(j.morphs.length); this.faces = []; this.meshes = [];
    const T = (n, s) => tex(`av/${model}_${n}.webp`, s);
    for (const p of j.parts) {
      const G = new THREE.BufferGeometry(), F = (o, n) => new Float32Array(B, o, n);
      G.setAttribute('position', new THREE.BufferAttribute(/body|hair|head|opacity|plug/.test(p.name) ? shape(F(p.P, p.v * 3), new Uint8Array(B, p.J, p.v * 4), new Uint8Array(B, p.W, p.v * 4), j.joints.map((i) => j.bones[i].n), this.build) : F(p.P, p.v * 3), 3));
      G.setAttribute('normal', new THREE.BufferAttribute(Float32Array.from(new Int8Array(B, p.N, p.v * 3), (x) => x / 127), 3));
      G.setAttribute('uv', new THREE.BufferAttribute(F(p.U, p.v * 2), 2));
      const sw = Float32Array.from(new Uint8Array(B, p.W, p.v * 4)); for (let i = 0; i < sw.length; i += 4) { const k = sw[i] + sw[i + 1] + sw[i + 2] + sw[i + 3]; for (let e = 0; e < 4; e++) sw[i + e] /= k; } // must sum to exactly 1
      G.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4));
      G.setAttribute('skinIndex', new THREE.BufferAttribute(new Uint8Array(B, p.J, p.v * 4), 4));
      G.setIndex(new THREE.BufferAttribute(new Uint16Array(B, p.I, p.i), 1));
      if (p.M >= 0) {
        const A = new Int16Array(B, p.M, p.v * 3 * j.morphs.length), k = p.ms / 32767;
        G.morphTargetsRelative = true;
        G.morphAttributes.position = j.morphs.map((_, i) => new THREE.BufferAttribute(Float32Array.from(A.subarray(i * p.v * 3, (i + 1) * p.v * 3), (x) => x * k), 3));
      }
      let mat;
      if (p.name === 'hair') mat = new THREE.MeshStandardMaterial({ map: T('hair_color', 1), roughness: .55, alphaTest: .42, side: THREE.DoubleSide });
      else if (p.name === 'plug') mat = new THREE.MeshStandardMaterial({ color: 0xcfcabd, roughness: .95, side: THREE.DoubleSide });
      else if (p.name === 'frames') mat = framesMat();
      else if (/opacity/.test(p.name)) mat = new THREE.MeshStandardMaterial({ map: T('opacity_color', 1), roughness: .62, transparent: true, alphaTest: .08, side: THREE.DoubleSide, depthWrite: true });
      else if (/glasses/.test(p.name)) mat = new THREE.MeshStandardMaterial({ map: T('glasses_opacity_color', 1), roughness: .12, metalness: .1, transparent: true, side: THREE.DoubleSide });
      else {
        const n = /head/.test(p.name) ? 'head' : /helmet/.test(p.name) ? 'helmet' : 'body';
        mat = skinPatch(new THREE.MeshStandardMaterial({ map: T(n + '_color', 1), normalMap: T(n + '_normal'), roughnessMap: T(n + '_specular'), roughness: n === 'head' ? .72 : .95 }), n === 'head');
        mat.normalScale.set(1, -1); if (n === 'head') mat.normalScale.set(.85, -.85);
      }
      const m = new THREE.SkinnedMesh(G, mat); m.castShadow = !/glasses/.test(p.name); m.receiveShadow = true; m.frustumCulled = false;
      if (/opacity/.test(p.name)) m.renderOrder = 2; if (/glasses/.test(p.name)) m.renderOrder = 3;
      m.bind(this.skel, new THREE.Matrix4()); if (p.name === 'body') m.userData.body = 1; if (p.name === 'plug') this.own = m; this.root.add(m); this.meshes.push(m); if (p.M >= 0) this.faces.push(m);
    }
    this.root.updateMatrixWorld(true);
    // rest-pose forward axis of head and eyes, in each bone's own space
    const loc = (b) => { b.getWorldQuaternion(q); return new THREE.Vector3(0, 0, 1).applyQuaternion(q.invert()); };
    this.fw = { Head: loc(this.b.Bip01_Head), REye: loc(this.b.Bip01_REye), LEye: loc(this.b.Bip01_LEye) };
    this.rest = this.bones.map((b) => b.quaternion.clone());
    this.faceBones = this.bones.map((b, i) => i).filter((i) => /Eye$|Jaw/.test(this.bones[i].name));
    if (this.build) for (const n of ['Bip01_L_UpperArm', 'Bip01_R_UpperArm']) { const b = this.b[n]; b.position.multiplyScalar(1 + .24 * this.build); }
    this.mix = new THREE.AnimationMixer(this.root); this.acts = {}; this.emo = 'neutral'; this.emoK = 1; this.blinkT = 1 + Math.random() * 3; this.bl = 0; this.gaze = null; this.gw = 0; this.sac = new THREE.Vector3(); this.sacT = 0; this.track = null; this.lod = 0;
    this.h = this.b.Bip01.position.y; this.play('idle_neutral_01', 0);
  }
  // outfits: bodies are interchangeable because everyone of a sex shares one skeleton; hands take the wearer's skin tone
  async wear(model) {
    const own = model === this.model, j = await jbody(model), p = j.parts.find((x) => x.name === 'body'), B = buf(j.b64), old = this.meshes.find((m) => m.userData.body); if (this.want && this.want !== model) return; const names = j.joints.map((i) => nm(j.bones[i].n)), map = names.map((n) => this.skel.bones.findIndex((b) => b.name === n));
    const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.BufferAttribute(shape(new Float32Array(B, p.P, p.v * 3), new Uint8Array(B, p.J, p.v * 4), new Uint8Array(B, p.W, p.v * 4), names, this.build), 3)); G.setAttribute('normal', new THREE.BufferAttribute(Float32Array.from(new Int8Array(B, p.N, p.v * 3), (x) => x / 127), 3)); G.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(B, p.U, p.v * 2), 2)); const sw = Float32Array.from(new Uint8Array(B, p.W, p.v * 4)); for (let i = 0; i < sw.length; i += 4) { const k = sw[i] + sw[i + 1] + sw[i + 2] + sw[i + 3]; for (let e = 0; e < 4; e++) sw[i + e] /= k; } G.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4)); G.setAttribute('skinIndex', new THREE.BufferAttribute(Uint8Array.from(new Uint8Array(B, p.J, p.v * 4), (x) => map[x]), 4)); G.setIndex(new THREE.BufferAttribute(new Uint16Array(B, p.I, p.i), 1));
    const T = (n, s) => tex(`av/${model}_body_${n}.webp`, s), m0 = new THREE.MeshStandardMaterial({ map: T('color', 1), normalMap: T('normal'), roughnessMap: T('specular'), roughness: .95 }); m0.normalScale.set(1, -1); if (!own && this.skinH && j.skinB) m0.userData.skin = { value: new THREE.Vector3(...this.skinH.map((v, i) => clampK(v / j.skinB[i]))) }; skinPatch(m0, false);
    const m = new THREE.SkinnedMesh(G, m0); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; m.userData.body = 1; m.bind(this.skel, new THREE.Matrix4()); await new Promise((r) => { let n = 0; const c = () => m0.map.image?.width || n++ > 60 ? r() : setTimeout(c, 50); c(); }); this.root.add(m); old.removeFromParent(); old.geometry.dispose(); this.meshes[this.meshes.indexOf(old)] = m; this.outfit = model; if (this.own) this.own.visible = own;
    // an undershirt behind open collars, so no head and shirt pairing shows daylight at the throat
    if (this.plug) { this.plug.removeFromParent(); this.plug = null; } const c = PLUG[model]; if (c && !own) { const q = new THREE.Mesh(PG, new THREE.MeshStandardMaterial({ color: c, roughness: .95 })); q.receiveShadow = true; const k = this.skel.bones.findIndex((b) => b.name === 'Bip01_Spine2'); q.matrixAutoUpdate = false; q.matrix.copy(this.skel.boneInverses[k]).multiply(new THREE.Matrix4().compose(new THREE.Vector3(0, this.g === 'm' ? .028 : .022, this.g === 'm' ? 1.462 : 1.395), new THREE.Quaternion(), new THREE.Vector3(...(this.g === 'm' ? [.074, .062, .05] : [.066, .056, .055])))); this.skel.bones[k].add(q); this.plug = q; }
  }
  act(n) { return this.acts[n] ??= this.mix.clipAction(this.clips[n]); }
  play(n, fade = .35, rate = 1) {
    if (!this.clips[n]) return; const a = this.act(n); a.timeScale = rate; if (this.cur === n) return;
    const p = this.cur && this.act(this.cur); a.reset(); a.setLoop(THREE.LoopRepeat); a.enabled = true; a.play();
    if (/idle|walk/.test(n)) a.time = Math.random() * a.getClip().duration;
    if (p) { a.crossFadeFrom(p, fade, false); } this.cur = n; this.once = 0;
  }
  // one gesture, then back to a resting pose
  gesture(n, back = 'gestic_listen_neutral_01') { if (!this.clips[n]) return; if (this.cur === n) this.act(n).reset().play(); else this.play(n, .3); this.once = this.clips[n].duration - .35; this.back = back; }
  react(e) { const n = REACT[e]; if (n) this.gesture(n); }
  talk(e) { const l = TALK[e] || TALK.def; const n = l[Math.random() * l.length | 0]; if (this.cur !== n) this.play(n, .4); }
  listen() { this.play('gestic_listen_neutral_01', .5); }
  setEmo(e, k = 1) { this.emo = EMO[e] ? e : 'neutral'; this.emoK = k; }
  headPos(o = new THREE.Vector3()) { return this.b.Bip01_Head.getWorldPosition(o); }
  aim(bone, fwd, target, max, w) {
    bone.getWorldPosition(v2); v.copy(target).sub(v2).normalize(); bone.getWorldQuaternion(q);
    ax.copy(fwd).applyQuaternion(q); q2.setFromUnitVectors(ax, v); const a = 2 * Math.acos(Math.min(1, Math.abs(q2.w))); const k = Math.min(1, max / Math.max(a, 1e-4)) * w;
    q2.slerp(qi.identity(), 1 - k); q.premultiply(q2); bone.parent.getWorldQuaternion(q2); bone.quaternion.copy(q2.invert().multiply(q)); bone.updateWorldMatrix(false, false);
  }
  // a fuller build carries the arms and legs a little wider
  spread() { this.root.updateWorldMatrix(true, true); ax.set(0, 0, 1).applyQuaternion(this.root.getWorldQuaternion(q)); for (const [n, s] of [['L_UpperArm', .13], ['R_UpperArm', -.13], ['L_Thigh', .03], ['R_Thigh', -.03]]) { const b = this.b['Bip01_' + n]; q2.setFromAxisAngle(ax, s * this.build); b.getWorldQuaternion(q); q.premultiply(q2); b.parent.getWorldQuaternion(q2); b.quaternion.copy(q2.invert().multiply(q)); } }
  // t: seconds into the voice clip, or null when silent; level 0..1 loudness
  update(dt, t = null, level = 1) {
    if (this.once > 0) { this.once -= dt; if (this.once <= 0) this.play(this.back, .4); }
    for (const i of this.faceBones) this.bones[i].quaternion.copy(this.rest[i]);
    this.mix.update(dt); if (this.build) this.spread(); if (this.lod > 1) return;
    this.root.updateWorldMatrix(true, true);
    const W = {}; const E = EMO[this.emo]; for (const k in E) W[k] = E[k] * this.emoK;
    if ((this.blinkT -= dt) < 0) { this.blinkT = 1.8 + Math.random() * 4; this.bl = .001; if (Math.random() < .15) this.blinkT = .3; }
    if (this.bl) { this.bl += dt / .17; if (this.bl >= 1) this.bl = 0; W.blink = Math.sin(this.bl * Math.PI) ** .7; }
    if (this.squint) W.blink = Math.max(W.blink || 0, this.squint);
    let fast = false;
    if (t != null && this.track) {
      fast = true; const T = this.track, c = t * 100; const lev = .55 + .6 * Math.min(1, level);
      for (let i = 0; i < T.length; i += 2) {
        const a = T[i], z = T[i + 2] ?? a + 12; if (z < c - 9) continue; if (a > c + 9) break; const id = T[i + 1]; if (!id) continue;
        const u = Math.max(0, Math.min(1, (c - a + 6) / 7)) * Math.max(0, Math.min(1, (z - c + 5) / 7)); const n = VIS[id];
        W[n] = Math.max(W[n] || 0, u * (id >= 10 ? (id === 10 || id === 13 ? .52 : .72) * lev : id < 3 ? .95 : .6 * lev)); if (id >= 10) W.jaw = Math.max(W.jaw || 0, u * lev * (n === 'aa' ? .12 : n === 'O' ? .1 : .05));
      }
      for (const k of ['smile', 'frown', 'press']) if (W[k]) W[k] *= .55;
      W.browOut = (W.browOut || 0) + Math.max(0, Math.sin(t * 1.9) * Math.sin(t * .7 + 1)) * .3 * lev;
    }
    for (const k in this.mi) { const i = this.mi[k], w = W[k] || 0; const r = k === 'blink' ? 1 : fast && VIS.includes(k) || k === 'jaw' ? 1 - Math.exp(-dt * 34) : 1 - Math.exp(-dt * 6); this.mw[i] += (w - this.mw[i]) * r; }
    for (const m of this.faces) for (let i = 0; i < this.mw.length; i++) m.morphTargetInfluences[i] = this.mw[i];
    this.gw += ((this.gaze ? 1 : 0) - this.gw) * (1 - Math.exp(-dt * 4));
    if (this.gaze) this.gl = (this.gl || this.gaze.clone()).lerp(this.gaze, 1 - Math.exp(-dt * 7));
    if (this.gw > .02 && this.gl) {
      if ((this.sacT -= dt) < 0) { this.sacT = .5 + Math.random() * 1.6; this.sac.set((Math.random() - .5) * .07, (Math.random() - .5) * .05, (Math.random() - .5) * .07); if (Math.random() < .12) this.sac.multiplyScalar(5); }
      this.aim(this.b.Bip01_Head, this.fw.Head, this.gl, .75, this.gw * .72); ax.copy(this.gl).add(this.sac); const tgt = ax.clone();
      this.b.Bip01_Head.updateWorldMatrix(false, true); this.aim(this.b.Bip01_REye, this.fw.REye, tgt, .42, this.gw); this.aim(this.b.Bip01_LEye, this.fw.LEye, tgt, .42, this.gw);
    }
  }
}
