const VERTEX_SHADER = `
attribute vec2 a_pos;
void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `
precision highp float;

uniform vec2 u_res;
uniform float u_scroll;
uniform float u_agitate;
uniform vec2 u_pointer;
uniform float u_pointer_force;
uniform vec3 u_paper;
uniform vec3 u_ink;
uniform vec3 u_accent;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p *= 2.02;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 p0 = (gl_FragCoord.xy - 0.5 * u_res) / min(u_res.x, u_res.y) * 2.4;

  // Scroll translates the field monotonically: no noise-phase reversal.
  vec2 p = p0;
  p.y += u_scroll * 1.8;

  vec2 toPointer = p0 - u_pointer;
  float pointerDist = length(toPointer);
  float pull = exp(-pointerDist * pointerDist * 2.2) * u_pointer_force;

  float warp = 0.28 + u_agitate * 0.12 + pull * 0.35;
  vec2 q = p + warp * vec2(
    fbm(p * 0.9 + 3.1),
    fbm(p * 0.9 - 1.7 + 4.7)
  );
  q += normalize(toPointer + 0.0001) * pull * 0.14;

  float n = fbm(q);

  float bands = 9.0;
  float v = fract(n * bands);
  float w = 0.028 + u_agitate * 0.03;
  float line = 1.0 - smoothstep(0.0, w, min(v, 1.0 - v));
  line *= 0.11 + 0.07 * smoothstep(0.2, 0.8, n);

  float v2 = fract(n * 3.0 + 0.35);
  float band = 1.0 - smoothstep(0.0, 0.012, min(v2, 1.0 - v2));

  vec3 col = u_paper;
  col = mix(col, u_ink, line);
  col = mix(col, u_accent, band * 0.38);
  col += (hash(gl_FragCoord.xy) - 0.5) * 0.028;

  gl_FragColor = vec4(col, 1.0);
}
`;

const compileShader = (gl, type, source) => {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const info = gl.getShaderInfoLog(shader);
    gl.deleteShader(shader);
    throw new Error(`Field shader compile failed: ${info}`);
  }
  return shader;
};

const parseColor = (value, fallback) => {
  const hex = (value || "").trim().replace("#", "");
  if (!/^[0-9a-fA-F]{6}$/.test(hex)) return fallback;
  return [
    parseInt(hex.slice(0, 2), 16) / 255,
    parseInt(hex.slice(2, 4), 16) / 255,
    parseInt(hex.slice(4, 6), 16) / 255,
  ];
};

const initField = () => {
  const canvas = document.getElementById("field");
  if (!canvas) return;

  const gl = canvas.getContext("webgl", {
    antialias: false,
    alpha: false,
    powerPreference: "low-power",
  });
  if (!gl) return;

  let program;
  try {
    const vertex = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fragment = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    program = gl.createProgram();
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
    gl.deleteShader(vertex);
    gl.deleteShader(fragment);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      throw new Error(`Field program link failed: ${gl.getProgramInfoLog(program)}`);
    }
  } catch (error) {
    console.error(error);
    return;
  }

  gl.useProgram(program);

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW
  );
  const positionLocation = gl.getAttribLocation(program, "a_pos");
  gl.enableVertexAttribArray(positionLocation);
  gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

  const uniforms = {
    res: gl.getUniformLocation(program, "u_res"),
    scroll: gl.getUniformLocation(program, "u_scroll"),
    agitate: gl.getUniformLocation(program, "u_agitate"),
    pointer: gl.getUniformLocation(program, "u_pointer"),
    pointerForce: gl.getUniformLocation(program, "u_pointer_force"),
    paper: gl.getUniformLocation(program, "u_paper"),
    ink: gl.getUniformLocation(program, "u_ink"),
    accent: gl.getUniformLocation(program, "u_accent"),
  };

  const rootStyle = getComputedStyle(document.documentElement);
  gl.uniform3fv(
    uniforms.paper,
    parseColor(rootStyle.getPropertyValue("--color-ground"), [0.96, 0.95, 0.93])
  );
  gl.uniform3fv(
    uniforms.ink,
    parseColor(rootStyle.getPropertyValue("--color-rule"), [0.1, 0.11, 0.13])
  );
  gl.uniform3fv(
    uniforms.accent,
    parseColor(rootStyle.getPropertyValue("--color-active"), [0.02, 0.43, 0.44])
  );

  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(pointer: fine)").matches;

  let scrollTarget = 0;
  let scrollCurrent = 0;
  let agitate = 0;
  const pointerTarget = { x: 0, y: 0 };
  const pointerCurrent = { x: 0, y: 0 };
  let pointerForceTarget = 0;
  let pointerForce = 0;
  let raf = 0;
  let lastTime = 0;

  const draw = () => {
    gl.uniform1f(uniforms.scroll, scrollCurrent);
    gl.uniform1f(uniforms.agitate, agitate);
    gl.uniform2f(uniforms.pointer, pointerCurrent.x, pointerCurrent.y);
    gl.uniform1f(uniforms.pointerForce, pointerForce);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const width = Math.max(1, Math.floor(window.innerWidth * dpr));
    const height = Math.max(1, Math.floor(window.innerHeight * dpr));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    gl.viewport(0, 0, width, height);
    gl.uniform2f(uniforms.res, width, height);
    draw();
  };

  const maxScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    return max > 0 ? max : 1;
  };

  const loop = (time) => {
    raf = 0;
    const dt = lastTime ? Math.min(0.05, (time - lastTime) / 1000) : 1 / 60;
    lastTime = time;

    const diff = scrollTarget - scrollCurrent;
    scrollCurrent += diff * (1 - Math.exp(-dt * 6.5));
    const targetAgitate = Math.min(1, Math.abs(diff) * 12);
    agitate += (targetAgitate - agitate) * (1 - Math.exp(-dt * 7));

    const pointerEase = 1 - Math.exp(-dt * 9);
    pointerCurrent.x += (pointerTarget.x - pointerCurrent.x) * pointerEase;
    pointerCurrent.y += (pointerTarget.y - pointerCurrent.y) * pointerEase;
    pointerForce += (pointerForceTarget - pointerForce) * pointerEase;

    draw();

    const settled =
      Math.abs(scrollTarget - scrollCurrent) < 0.0004 &&
      agitate < 0.002 &&
      Math.abs(pointerForceTarget - pointerForce) < 0.002 &&
      Math.abs(pointerTarget.x - pointerCurrent.x) < 0.0005 &&
      Math.abs(pointerTarget.y - pointerCurrent.y) < 0.0005;

    if (!settled) {
      raf = requestAnimationFrame(loop);
    } else {
      lastTime = 0;
    }
  };

  const requestFrame = () => {
    if (reduced || raf || document.hidden) return;
    raf = requestAnimationFrame(loop);
  };

  const onScroll = () => {
    scrollTarget = Math.min(1, Math.max(0, window.scrollY / maxScroll()));
    requestFrame();
  };

  const onPointerMove = (event) => {
    if (event.pointerType === "touch") return;
    const min = Math.min(window.innerWidth, window.innerHeight);
    pointerTarget.x = ((event.clientX - window.innerWidth / 2) / min) * 2.4;
    pointerTarget.y = -((event.clientY - window.innerHeight / 2) / min) * 2.4;
    pointerForceTarget = 1;
    requestFrame();
  };

  const releasePointer = () => {
    pointerForceTarget = 0;
    requestFrame();
  };

  resize();
  window.addEventListener("resize", resize);

  if (reduced) return;

  window.addEventListener("scroll", onScroll, { passive: true });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    } else {
      requestFrame();
    }
  });

  if (finePointer) {
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", releasePointer);
  }

  onScroll();
};

export { initField };
