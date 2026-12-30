// @ts-nocheck
// Small 3D engine written for Algo City: rounded boxes, balls, rings and discs with sun light and soft shadows.
export const E3 = (cv, o) => {
const g = cv.getContext('webgl2', { antialias: true, alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: !!o.keep });
if (!g) return null;
const lin = (h) => [1, 3, 5].map((i) => Math.pow(parseInt(h.slice(i, i + 2), 16) / 255, 2.2));
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], norm = (a) => { const l = Math.hypot(...a) || 1; return a.map((x) => x / l); };
const mul = (a, b) => { const r = new Float32Array(16); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) for (let k = 0; k < 4; k++) r[i * 4 + j] += b[i * 4 + k] * a[k * 4 + j]; return r; };
const look = (e, t) => { const z = norm(sub(e, t)), x = norm(cross(Math.abs(z[1]) > 0.999 ? [0, 0, -1] : [0, 1, 0], z)), y = cross(z, x); return [x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, e), -dot(y, e), -dot(z, e), 1]; };
const VS = `#version 300 es
layout(location=0) in vec3 s;layout(location=1) in vec3 n;layout(location=2) in vec4 m0;layout(location=3) in vec4 m1;layout(location=4) in vec4 m2;layout(location=5) in vec4 z;layout(location=6) in vec4 c;layout(location=7) in vec4 q;layout(location=8) in vec4 u;
uniform mat4 VP,LP;out vec3 P,N;out vec4 C,Q,S;out vec2 U;
void main(){mat3 M=mat3(m0.xyz,m1.xyz,m2.xyz);vec3 l=s*(z.xyz*.5-z.w)+n*z.w;P=M*l+vec3(m0.w,m1.w,m2.w);N=M*n;C=c;Q=q;U=mix(u.xy,u.zw,vec2(s.x*.5+.5,.5-s.y*.5));S=LP*vec4(P+N*.05,1.);gl_Position=VP*vec4(P,1.);}`;
const FS = `#version 300 es
precision highp float;precision highp sampler2DShadow;in vec3 P,N;in vec4 C,Q,S;in vec2 U;out vec4 O;
uniform vec3 E,L,SC,SK,GR;uniform vec2 F;uniform sampler2DShadow T;
float sh(){vec3 p=S.xyz/S.w*.5+.5;if(p.x<0.||p.x>1.||p.y<0.||p.y>1.||p.z>1.)return 1.;float r=0.;for(int i=-1;i<2;i++)for(int j=-1;j<2;j++)r+=texture(T,vec3(p.xy+vec2(i,j)*1.3/float(textureSize(T,0).x),p.z-.0012));return r/9.;}
void main(){float d=distance(P,E),f=1.-smoothstep(F.x,F.y,d);
if(Q.z>2.5){float a=(1.-sh())*C.a*f;O=vec4(pow(C.rgb,vec3(1./2.2))*a,a);return;}
vec3 n=normalize(N),v=normalize(E-P);float nl=max(dot(n,L),0.),k=sh();vec3 am=mix(GR,SK,n.y*.5+.5);
vec3 c=C.rgb*(am+SC*nl*k);vec3 r=reflect(-v,n);vec3 en=mix(GR,SK*1.35+.12,smoothstep(-.35,.65,r.y));
float sb=smoothstep(.86,.97,dot(r,normalize(vec3(-.45,.75,.5))))+.6*smoothstep(.95,.99,dot(r,normalize(vec3(.8,.45,.3)))),fr=pow(1.-max(dot(n,v),0.),3.5);
c=mix(c,en,Q.y*(.05+.65*fr))+sb*Q.y*.5*(.35+.65*k);c=mix(c,C.rgb*1.25,Q.x);c/=max(1.,max(c.r,max(c.g,c.b)));
float a=C.a;if(a<.995)a=clamp(a+fr*.75+sb*Q.y*.35,0.,1.);a*=f;O=vec4(pow(clamp(c,0.,1.),vec3(1./2.2))*a,a);}`;
const SF = `#version 300 es
precision highp float;in vec4 C,Q;void main(){if(C.a<.6||Q.z>.5)discard;}`;
const prog = (v, f) => { const p = g.createProgram(); for (const [t, s] of [[g.VERTEX_SHADER, v], [g.FRAGMENT_SHADER, f]]) { const x = g.createShader(t); g.shaderSource(x, s); g.compileShader(x); if (!g.getShaderParameter(x, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(x)); g.attachShader(p, x); } g.linkProgram(p); return p; };
const pr = prog(VS, FS), ps = prog(VS, SF), UL = new Map(), U = (p, n) => { const k = (p === pr ? 1 : 0) + n; if (!UL.has(k)) UL.set(k, g.getUniformLocation(p, n)); return UL.get(k); };
// Every shape is "corner sign * (half size - radius) + normal * radius", so edges stay evenly rounded at any size.
const mesh = (v, t) => { const ix = []; for (const [a, b, c] of t) { const p = (i) => v[i].slice(0, 3).map((x, k) => x * 0.6 + v[i][k + 3] * 0.4), m = cross(sub(p(b), p(a)), sub(p(c), p(a))); if (Math.hypot(...m) < 1e-7) continue; const nn = [0, 1, 2].map((k) => v[a][k + 3] + v[b][k + 3] + v[c][k + 3]); dot(m, nn) < 0 ? ix.push(a, c, b) : ix.push(a, b, c); }
const o = g.createVertexArray(); g.bindVertexArray(o); g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array(v.flat()), g.STATIC_DRAW); for (const i of [0, 1]) { g.enableVertexAttribArray(i); g.vertexAttribPointer(i, 3, g.FLOAT, false, 24, i * 12); }
g.bindBuffer(g.ELEMENT_ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ELEMENT_ARRAY_BUFFER, new Uint16Array(ix), g.STATIC_DRAW); const ib = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, ib); for (let i = 0; i < 7; i++) { g.enableVertexAttribArray(i + 2); g.vertexAttribPointer(i + 2, 4, g.FLOAT, false, 112, i * 16); g.vertexAttribDivisor(i + 2, 1); } return { o, ib, n: ix.length }; };
const rb = (k) => { const v = [], t = [], ax = []; for (let i = 0; i <= k; i++) ax.push([-1, i / k - 1]); for (let i = 0; i <= k; i++) ax.push([1, i / k]); const w = ax.length;
for (let f = 0; f < 3; f++) for (const s of [-1, 1]) { const b = v.length; for (const [sa, a] of ax) for (const [sc, c] of ax) { const n = [0, 0, 0], q = [0, 0, 0], T = (x) => Math.tan(x * Math.PI / 4); n[f] = s; n[(f + 1) % 3] = T(a); n[(f + 2) % 3] = T(c); q[f] = s; q[(f + 1) % 3] = sa; q[(f + 2) % 3] = sc; v.push([...q, ...norm(n)]); } for (let i = 0; i < w - 1; i++) for (let j = 0; j < w - 1; j++) { const p = b + i * w + j; t.push([p, p + 1, p + w], [p + 1, p + w + 1, p + w]); } } return mesh(v, t); };
const ring = (A, B) => { const v = [], t = []; for (let i = 0; i <= A; i++) for (let j = 0; j <= B; j++) { const a = i / A * Math.PI * 2, b = j / B * Math.PI * 2; v.push([Math.cos(a), 0, Math.sin(a), Math.cos(a) * Math.cos(b), Math.sin(b), Math.sin(a) * Math.cos(b)]); } for (let i = 0; i < A; i++) for (let j = 0; j < B; j++) { const p = i * (B + 1) + j; t.push([p, p + 1, p + B + 1], [p + 1, p + B + 2, p + B + 1]); } return mesh(v, t); };
const disc = (A) => { const v = [], t = [], k = 4; for (const s of [-1, 1]) { const b = v.length; v.push([0, s, 0, 0, s, 0]); for (let i = 0; i <= A; i++) for (let j = 0; j <= k; j++) { const a = i / A * Math.PI * 2, e = j / k * Math.PI / 2; v.push([Math.cos(a), s, Math.sin(a), Math.cos(a) * Math.cos(e), s * Math.sin(e), Math.sin(a) * Math.cos(e)]); } for (let i = 0; i < A; i++) { const p = b + 1 + i * (k + 1), q = p + k + 1; t.push([b, p + k, q + k]); for (let j = 0; j < k; j++) t.push([p + j, p + j + 1, q + j], [p + j + 1, q + j + 1, q + j]); } }
const h = v.length; for (let i = 0; i <= A; i++) for (const s of [-1, 1]) { const a = i / A * Math.PI * 2; v.push([Math.cos(a), s, Math.sin(a), Math.cos(a), 0, Math.sin(a)]); } for (let i = 0; i < A; i++) { const p = h + i * 2; t.push([p, p + 1, p + 2], [p + 1, p + 3, p + 2]); } return mesh(v, t); };
const M = { box: rb(2), ball: rb(5), ring: ring(96, 6), disc: disc(40), quad: mesh([[-1, -1, 0, 0, 0, 1], [1, -1, 0, 0, 0, 1], [1, 1, 0, 0, 0, 1], [-1, 1, 0, 0, 0, 1]], [[0, 1, 2], [0, 2, 3]]) };
const SZ = o.shadow || 2048, st = g.createTexture(); g.bindTexture(g.TEXTURE_2D, st); g.texStorage2D(g.TEXTURE_2D, 1, g.DEPTH_COMPONENT24, SZ, SZ); for (const [k, v] of [[g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR], [g.TEXTURE_COMPARE_MODE, g.COMPARE_REF_TO_TEXTURE], [g.TEXTURE_COMPARE_FUNC, g.LEQUAL], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]]) g.texParameteri(g.TEXTURE_2D, k, v);
const fb = g.createFramebuffer(); g.bindFramebuffer(g.FRAMEBUFFER, fb); g.framebufferTexture2D(g.FRAMEBUFFER, g.DEPTH_ATTACHMENT, g.TEXTURE_2D, st, 0); g.drawBuffers([g.NONE]);
let L, VP, eye, B; const I3 = [1, 0, 0, 0, 1, 0, 0, 0, 1];
const rot = (x = 0, y = 0, z = 0) => { const a = Math.cos(x), b = Math.sin(x), c = Math.cos(y), d = Math.sin(y), e = Math.cos(z), f = Math.sin(z); return [c * e + d * b * f, a * f, -d * e + c * b * f, -c * f + d * b * e, a * e, d * f + c * b * e, d * a, -b, c * a]; };
const cols = {}; const col = (h) => cols[h] || (cols[h] = lin(h));
const add = (k, x, y, z, sx, sy, sz, r, c, p = {}) => { const m = p.m || (p.rx || p.ry || p.rz ? rot(p.rx, p.ry, p.rz) : I3), q = typeof c === 'string' ? col(c) : c, u = p.uv || [0, 0, 1, 1], al = p.a ?? 1; (al < 0.995 || p.mode ? B.t : B.o).push([k, [m[0], m[1], m[2], x, m[3], m[4], m[5], y, m[6], m[7], m[8], z, sx, sy, sz, Math.min(r, sx / 2, k === 'ring' ? 9 : sy / 2, sz / 2), q[0], q[1], q[2], al, p.e || 0, p.g ?? 0.5, p.mode || 0, 0, ...u]]); };
const G = { t: 0, W: 1, H: 1, lin, rot, norm, cross, dot, sub,
mix: (a, b, k) => { const p = typeof a === 'string' ? col(a) : a, q = typeof b === 'string' ? col(b) : b; return p.map((x, i) => x + (q[i] - x) * k); },
begin() { B = { o: [], t: [] }; },
box: (x, y, z, sx, sy, sz, c, p) => add('box', x, y, z, sx, sy, sz, p?.r ?? 0.08, c, p),
ball: (x, y, z, d, c, p) => add('ball', x, y, z, d, d, d, d / 2, c, p),
ring: (x, y, z, d, th, c, p) => add('ring', x, y, z, d, th * 2, d, th, c, p),
oval: (x, y, z, dx, dz, th, c, p) => add('ring', x, y, z, dx, th * 2, dz, th, c, p),
disc: (x, y, z, d, h, c, p) => add('disc', x, y, z, d, h, d, p?.r ?? 0.06, c, p),
shade: (y, s, a, c = '#102b41') => add('quad', 0, y, 0, s, s, 0, 0, c, { m: [1, 0, 0, 0, 0, -1, 0, 1, 0], mode: 3, a }),
cam(e, t, fov = 32, sx = 0, sy = 0) { eye = e; const f = 1 / Math.tan(fov * Math.PI / 360), a = G.W / G.H, n = 0.3, r = 260; VP = mul([f / a, 0, 0, 0, 0, f, 0, 0, -sx, -sy, (r + n) / (n - r), -1, 0, 0, 2 * r * n / (n - r), 0], look(e, t)); },
at(p) { const w = VP[3] * p[0] + VP[7] * p[1] + VP[11] * p[2] + VP[15]; return { x: ((VP[0] * p[0] + VP[4] * p[1] + VP[8] * p[2] + VP[12]) / w * 0.5 + 0.5) * G.W, y: (0.5 - (VP[1] * p[0] + VP[5] * p[1] + VP[9] * p[2] + VP[13]) / w * 0.5) * G.H, w, d: Math.hypot(...sub(p, eye)) }; },
end() { const c = o.at || [0, 0, 0], s = o.size || 16, sun = norm(o.sun || [-0.5, 1, 0.45]), LP = mul([1 / s, 0, 0, 0, 0, 1 / s, 0, 0, 0, 0, -1 / 60, 0, 0, 0, 0, 1], look(c.map((v, i) => v + sun[i] * 40), c).map((v) => v)); LP[14] = LP[14] + 0; const LQ = mul([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, -0.35, 1], LP);
const up = {}; for (const [k, d] of B.o) (up[k] ||= []).push(d);
for (const k in up) { const n = up[k].length, f = new Float32Array(n * 28); up[k].forEach((d, i) => f.set(d, i * 28)); g.bindBuffer(g.ARRAY_BUFFER, M[k].ib); g.bufferData(g.ARRAY_BUFFER, f, g.DYNAMIC_DRAW); }
const draw = () => { for (const k in up) { g.bindVertexArray(M[k].o); g.drawElementsInstanced(g.TRIANGLES, M[k].n, g.UNSIGNED_SHORT, 0, up[k].length); } };
g.enable(g.DEPTH_TEST); g.enable(g.CULL_FACE); g.disable(g.BLEND); g.depthMask(true); g.bindFramebuffer(g.FRAMEBUFFER, fb); g.viewport(0, 0, SZ, SZ); g.clear(g.DEPTH_BUFFER_BIT); g.useProgram(ps); g.uniformMatrix4fv(U(ps, 'VP'), false, LQ); draw();
g.bindFramebuffer(g.FRAMEBUFFER, null); g.viewport(0, 0, cv.width, cv.height); g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT); g.useProgram(pr); g.uniformMatrix4fv(U(pr, 'VP'), false, VP); g.uniformMatrix4fv(U(pr, 'LP'), false, LQ); g.uniform3fv(U(pr, 'E'), eye); g.uniform3fv(U(pr, 'L'), sun); g.uniform3fv(U(pr, 'SC'), o.sunC || [0.95, 0.88, 0.78]); g.uniform3fv(U(pr, 'SK'), o.sky || [0.62, 0.72, 0.82]); g.uniform3fv(U(pr, 'GR'), o.ground || [0.42, 0.36, 0.33]); g.uniform2fv(U(pr, 'F'), o.fog || [200, 260]);
g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, st); g.uniform1i(U(pr, 'T'), 0); draw();
g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA); g.depthMask(false);
const D = (d) => (d[3] - eye[0]) ** 2 + (d[7] - eye[1]) ** 2 + (d[11] - eye[2]) ** 2, T = B.t.map((x) => [x[0], x[1], x[1][22] === 3 ? 1e9 : D(x[1])]).sort((a, b) => b[2] - a[2]);
for (let i = 0; i < T.length;) { let j = i; while (j < T.length && T[j][0] === T[i][0]) j++; const f = new Float32Array((j - i) * 28); for (let k = i; k < j; k++) f.set(T[k][1], (k - i) * 28); const m = M[T[i][0]]; g.bindBuffer(g.ARRAY_BUFFER, m.ib); g.bufferData(g.ARRAY_BUFFER, f, g.DYNAMIC_DRAW); g.bindVertexArray(m.o); g.drawElementsInstanced(g.TRIANGLES, m.n, g.UNSIGNED_SHORT, 0, j - i); i = j; }
g.depthMask(true); },
lost: () => g.isContextLost(), lose() { g.getExtension('WEBGL_lose_context')?.loseContext(); } };
return G; };
