// Test only: a headset emulator (the test browser pretends to be a headset), enough of WebXR to drive the art view. The blocks and art are real.
window.__fakeXR = () => {
  const persp = (f, n, fa) => { const t = 1 / Math.tan(f / 2); return new Float32Array([t, 0, 0, 0, 0, t, 0, 0, 0, 0, (fa + n) / (n - fa), -1, 0, 0, 2 * fa * n / (n - fa), 0]); };
  let PM = persp(1.6, .05, 100);   // (X.fov(f, a): a narrower view, for a close look at a headset's pixel density; a: width over height of an eye)
  const st = {yaw: 0, pitch: 0, head: [0, 1.6, 0], ray: {o: [.2, 1.3, -.2], d: [0, 0, -1]}};
  const rigid = (R, t) => {   // R: 3 columns (camera to world), t: position
    const m = new Float32Array([R[0][0], R[0][1], R[0][2], 0, R[1][0], R[1][1], R[1][2], 0, R[2][0], R[2][1], R[2][2], 0, t[0], t[1], t[2], 1]);
    const it = [-(R[0][0] * t[0] + R[0][1] * t[1] + R[0][2] * t[2]), -(R[1][0] * t[0] + R[1][1] * t[1] + R[1][2] * t[2]), -(R[2][0] * t[0] + R[2][1] * t[1] + R[2][2] * t[2])];
    const inv = new Float32Array([R[0][0], R[1][0], R[2][0], 0, R[0][1], R[1][1], R[2][1], 0, R[0][2], R[1][2], R[2][2], 0, it[0], it[1], it[2], 1]);
    return {matrix: m, position: {x: t[0], y: t[1], z: t[2]}, inverse: {matrix: inv}};
  };
  const look = (f) => { const l = Math.hypot(...f); f = f.map(e => e / l); let x = [-f[2], 0, f[0]]; const xl = Math.hypot(...x) || 1; x = x.map(e => e / xl); const y = [x[1] * f[2] - x[2] * f[1], x[2] * f[0] - x[0] * f[2], x[0] * f[1] - x[1] * f[0]]; return [x, y, f.map(e => -e)]; };
  const fwd = () => [Math.sin(st.yaw) * Math.cos(st.pitch), Math.sin(st.pitch), -Math.cos(st.yaw) * Math.cos(st.pitch)];
  const src = {targetRayMode: 'tracked-pointer', handedness: 'right', targetRaySpace: {ray: 1}, gamepad: {axes: [0, 0, 0, 0], buttons: []}};
  let W = 1280, H = 720;
  const s = {inputSources: [src], renderState: {}, ev: {}, addEventListener(n, f) { (this.ev[n] = this.ev[n] || []).push(f); },
    updateRenderState(o) { Object.assign(this.renderState, o); }, requestReferenceSpace: async t => ({type: t}),
    requestAnimationFrame(cb) { return requestAnimationFrame(t => { if (!s.ended) cb(t, frame); }); }, end() { s.ended = true; (this.ev.end || []).forEach(f => f({})); }};
  const frame = {session: s,
    getViewerPose: () => { const R = look(fwd()), tr = rigid(R, st.head); return {transform: tr, views: [-1, 1].map(k => ({eye: k < 0 ? 'left' : 'right', projectionMatrix: PM, transform: rigid(R, st.head.map((e, a) => e + R[0][a] * .032 * k))}))}; },
    getPose: (space) => space.ray ? {transform: rigid(look(st.ray.d), st.ray.o)} : null};
  window.XRWebGLLayer = function (sess, gl, o) { this.framebuffer = null; this.alpha = o && o.alpha; this.getViewport = v => ({x: v.eye === 'left' ? 0 : W / 2, y: 0, width: W / 2, height: H}); };
  Object.defineProperty(navigator, 'xr', {configurable: true, value: {isSessionSupported: async m => true, requestSession: async m => { s.ended = false; s.mode = m; return s; }}});
  const fire = n => (s.ev[n] || []).forEach(f => f({frame, inputSource: src}));
  return {
    size: (w, h) => { W = w; H = h; },
    fov: (f, a) => { PM = persp(f, .05, 100); if (a) PM[0] = PM[5] / a; },
    turn: (yaw, pitch) => { st.yaw = yaw; st.pitch = pitch || 0; },
    aimAt: (p) => { const d = p.map((e, a) => e - st.ray.o[a]); st.ray.d = d; },
    aimDir: (d) => { st.ray.d = d; },
    tap: () => { fire('selectstart'); fire('select'); fire('selectend'); },
    down: () => fire('selectstart'), up: () => { fire('select'); fire('selectend'); },
    stick: x => { src.gamepad.axes[2] = x; },
    end: () => s.end(), mode: () => s.mode, ended: () => !!s.ended,
  };
};
