// Film finish: ambient occlusion, sun haze and shafts, bloom, depth of field, filmic tone and grade.
import * as THREE from 'three';
const VS = 'varying vec2 u; void main(){u=uv; gl_Position=vec4(position.xy,0.,1.);}';
const DEP = `uniform sampler2D tD; uniform mat4 iP; uniform float nr,fr; varying vec2 u;
 float lin(float d){return nr*fr/(fr-d*(fr-nr));} vec3 vp(vec2 p){float d=texture2D(tD,p).r; vec4 v=iP*vec4(vec3(p,d)*2.-1.,1.); return v.xyz/v.w;}`;
const sm = (fs, un) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: fs, uniforms: un, depthTest: false, depthWrite: false, toneMapped: false });
export class Post {
  constructor(r, Q) {
    this.r = r; this.Q = Q; this.q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.q.frustumCulled = false; this.s = new THREE.Scene(); this.s.add(this.q); this.c = new THREE.Camera();
    const U = this.U = { tC: { value: null }, tD: { value: null }, tA: { value: null }, tB: { value: null }, iP: { value: new THREE.Matrix4() }, iV: { value: new THREE.Matrix4() }, nr: { value: .1 }, fr: { value: 2500 }, px: { value: new THREE.Vector2() }, focus: { value: 3 }, dof: { value: 0 }, sun: { value: new THREE.Vector3() }, sunP: { value: new THREE.Vector3() }, sunC: { value: new THREE.Color() }, t: { value: 0 }, exp: { value: 1 }, fade: { value: 1 }, warm: { value: 0 }, asp: { value: 1 } };
    this.ao = sm(`${DEP} uniform float t,asp; float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      void main(){float d0=texture2D(tD,u).r; if(d0>.99999){gl_FragColor=vec4(1.);return;} vec3 p=vp(u); vec3 n=normalize(cross(dFdx(p),dFdy(p))); float R=.75; float sr=clamp(R/-p.z*.75,.004,.12); float a=h(gl_FragCoord.xy)*6.283,o=0.; const int N=${Q.high ? 16 : 11};
      for(int i=0;i<N;i++){float k=(float(i)+.5)/float(N); a+=2.4; vec2 q=u+vec2(cos(a),sin(a)*asp)*sr*k; vec3 v=vp(q)-p; float L=length(v); o+=max(0.,dot(n,v)/(L+.001)-.08)*smoothstep(R*1.6,0.,L);} o=1.-o/float(N)*2.1; gl_FragColor=vec4(clamp(o,0.,1.),-p.z,0.,1.);}`, U);
    this.bl = sm(`uniform sampler2D tC; uniform vec2 px,dir; varying vec2 u; void main(){vec2 c=texture2D(tC,u).rg; float s=0.,w=0.; for(int i=-3;i<4;i++){vec2 q=texture2D(tC,u+dir*px*float(i)).rg; float k=exp(-float(i*i)*.12)*exp(-abs(q.y-c.y)*4./(c.y*.12+.15)); s+=q.x*k; w+=k;} gl_FragColor=vec4(s/w,c.y,0.,1.);}`, { tC: { value: null }, px: { value: new THREE.Vector2() }, dir: { value: new THREE.Vector2(1, 0) } });
    this.dn = sm(`uniform sampler2D tC; uniform vec2 px; uniform float f; varying vec2 u; void main(){vec3 c=vec3(0.); for(int i=0;i<4;i++){vec2 o=vec2(i%2==0?-1.:1.,i<2?-1.:1.); vec3 q=min(texture2D(tC,u+o*px).rgb,vec3(24.)); if(f>.5){float l=max(q.r,max(q.g,q.b)); q*=smoothstep(.9,2.6,l)/(1.+l*.06);} c+=q;} gl_FragColor=vec4(c*.25,1.);}`, { tC: { value: null }, px: { value: new THREE.Vector2() }, f: { value: 0 } });
    this.up = sm(`uniform sampler2D tC,tB; uniform vec2 px; varying vec2 u; void main(){vec3 c=vec3(0.); for(int x=-1;x<2;x++)for(int y=-1;y<2;y++){float w=(2.-abs(float(x)))*(2.-abs(float(y)))/16.; c+=texture2D(tC,u+vec2(x,y)*px).rgb*w;} gl_FragColor=vec4(texture2D(tB,u).rgb+c*.82,1.);}`, { tC: { value: null }, tB: { value: null }, px: { value: new THREE.Vector2() } });
    this.fin = sm(`${DEP} uniform sampler2D tC,tA,tB; uniform mat4 iV; uniform vec2 px; uniform float focus,dof,t,exp0,fade,warm,asp; uniform vec3 sun,sunP,sunC; uniform float exp1;
      float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      float coc(float z){return clamp((abs(z-focus)-.32)/max(z,.3)*dof,0.,1.);}
      vec3 scn(vec2 p){return min(texture2D(tC,p).rgb,vec3(30.))*mix(.18,1.,texture2D(tA,p).r);}
      vec3 agx(vec3 v){v=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104)*v; v=clamp((log2(max(v,1e-10))+12.47393)/16.5,0.,1.); vec3 x2=v*v,x4=x2*x2; v=15.5*x4*x2-40.14*x4*v+31.96*x4-6.868*x2*v+.4298*x2+.1191*v-.00232;
        float l=dot(v,vec3(.2126,.7152,.0722)); v=pow(max(v,0.),vec3(1.22)); v=l+(v-l)*1.32; v=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116)*v; return pow(max(v,0.),vec3(2.2));}
      void main(){float d=texture2D(tD,u).r; float z=lin(d); vec3 c=scn(u);
        if(dof>.001){float r=coc(z); vec3 s=c; float w=1.; float a=h(gl_FragCoord.xy)*6.28; for(int i=0;i<26;i++){a+=2.39996; float k=sqrt((float(i)+.5)/26.); vec2 q=u+vec2(cos(a)/asp,sin(a))*k*.0145; float zz=lin(texture2D(tD,q).r); float cc=coc(zz); float ww=smoothstep(k-.12,k+.05,zz<z-.15?cc:min(cc,r)); s+=scn(q)*ww; w+=ww;} c=s/w;}
        vec4 f=iP*vec4(u*2.-1.,1.,1.); vec3 rd=normalize((iV*vec4(normalize(f.xyz/f.w),0.)).xyz); float sd=max(dot(rd,sun),0.); float ds=d>.99999?380.:min(z,900.); c+=sunC*(pow(sd,7.)*.3+pow(sd,30.)*.22)*(1.-exp(-ds*.0042))*(d>.99999?.25:1.);
        ${Q.low ? '' : `if(sunP.z<1.&&warm>.02){vec2 dl=(sunP.xy-u)*.055; vec2 q=u+dl*h(gl_FragCoord.xy+t); float g=0.,k=1.; for(int i=0;i<16;i++){g+=step(.99999,texture2D(tD,clamp(q,0.,1.)).r)*k; k*=.93; q+=dl;} c+=sunC*g/16.*pow(sd,5.)*.42*warm;}`}
        c+=texture2D(tB,u).rgb*.13; c*=exp1; c=agx(c);
        float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(c,c*vec3(1.035,1.,.95),smoothstep(.15,.8,l)); c=mix(c,c*vec3(.93,1.,1.07),1.-smoothstep(0.,.25,l)); vec2 v=(u-.5)*vec2(1.,.86); c*=1.-dot(v,v)*.62; c=mix(12.92*c,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c)); c+=(h(gl_FragCoord.xy+fract(t)*91.)-.5)*.018; gl_FragColor=vec4(c*fade,1.);}`, { ...U, exp1: U.exp, exp0: { value: 1 } });
  }
  size(w, h) {
    for (const k of ['main', 'a1', 'a2']) this[k]?.dispose(); this.mips?.forEach((m) => m.forEach((x) => x.dispose())); const HF = { type: THREE.HalfFloatType, depthBuffer: false }; const D = new THREE.DepthTexture(w, h, THREE.UnsignedIntType);
    this.main = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: this.Q.low ? 0 : 4, depthTexture: D }); const a = [Math.ceil(w / 2), Math.ceil(h / 2)]; this.a1 = new THREE.WebGLRenderTarget(...a, HF); this.a2 = new THREE.WebGLRenderTarget(...a, HF); this.mips = []; let x = w >> 1, y = h >> 1; for (let i = 0; i < (this.Q.low ? 4 : 6); i++) { this.mips.push([new THREE.WebGLRenderTarget(x, y, HF), new THREE.WebGLRenderTarget(x, y, HF)]); x = Math.max(2, x >> 1); y = Math.max(2, y >> 1); }
    this.U.px.value.set(1 / w, 1 / h); this.U.asp.value = w / h; this.w = w; this.h = h;
  }
  pass(m, t) { this.q.material = m; this.r.setRenderTarget(t); this.r.render(this.s, this.c); }
  render(scene, cam) {
    const { r, U } = this; r.setRenderTarget(this.main); r.clear(); r.render(scene, cam); const inf = { calls: r.info.render.calls, tris: r.info.render.triangles };
    U.tC.value = this.main.texture; U.tD.value = this.main.depthTexture; U.iP.value.copy(cam.projectionMatrixInverse); U.iV.value.copy(cam.matrixWorld); U.nr.value = cam.near; U.fr.value = cam.far; U.sunP.value.copy(U.sun.value).multiplyScalar(500).add(cam.position).project(cam); U.sunP.value.x = U.sunP.value.x * .5 + .5; U.sunP.value.y = U.sunP.value.y * .5 + .5;
    this.pass(this.ao, this.a1); const b = this.bl.uniforms; b.px.value.set(1 / this.a1.width, 1 / this.a1.height); b.tC.value = this.a1.texture; b.dir.value.set(1, 0); this.pass(this.bl, this.a2); b.tC.value = this.a2.texture; b.dir.value.set(0, 1); this.pass(this.bl, this.a1); U.tA.value = this.a1.texture;
    let src = this.main; const M = this.mips; M.forEach((m, i) => { const k = this.dn.uniforms; k.tC.value = src.texture; k.px.value.set(.5 / m[0].width, .5 / m[0].height); k.f.value = i ? 0 : 1; this.pass(this.dn, m[0]); src = m[0]; }); let acc = M[M.length - 1][0]; for (let i = M.length - 2; i >= 0; i--) { const k = this.up.uniforms; k.tC.value = acc.texture; k.tB.value = M[i][0].texture; k.px.value.set(1 / acc.width, 1 / acc.height); this.pass(this.up, M[i][1]); acc = M[i][1]; } U.tB.value = acc.texture; this.pass(this.fin, null); return inf;
  }
}
