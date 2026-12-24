"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "@/components/ThemeProvider";

type FlowGradientProps = {
  /**
   * hero: navy sky melting down into the page background.
   * band: a dark ribbon crossing the page.
   * footer: the page background melting down into navy.
   */
  variant: "hero" | "band" | "footer";
  className?: string;
};

const VARIANT_INDEX = { hero: 0, band: 1, footer: 2 } as const;

/** Seconds until the animation returns exactly to its first frame. */
const LOOP_SECONDS = 120;

const VERTEX = `
attribute vec2 p;
void main() { gl_Position = vec4(p, 0.0, 1.0); }
`;

const FRAGMENT = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform int uVariant;
uniform float uDark;
uniform vec2 uPointer;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

/* 0 = navy, 1 = page background. Hex values mirror globals.css. */
vec3 ramp(float v) {
  vec3 navy = mix(vec3(0.016, 0.035, 0.125), vec3(0.008, 0.016, 0.055), uDark);
  vec3 deep = vec3(0.075, 0.133, 0.478);
  vec3 blue = vec3(0.200, 0.333, 0.902);
  vec3 soft = mix(vec3(0.643, 0.698, 0.980), vec3(0.110, 0.180, 0.560), uDark);
  vec3 page = mix(vec3(0.980, 0.984, 1.000), vec3(0.024, 0.039, 0.110), uDark);
  vec3 c = mix(navy, deep, smoothstep(0.05, 0.30, v));
  c = mix(c, blue, smoothstep(0.26, 0.50, v));
  c = mix(c, soft, smoothstep(0.50, 0.72, v));
  return mix(c, page, smoothstep(0.68, 0.98, v));
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  uv.y = 1.0 - uv.y;
  /* Everything moves on sines with a whole number of turns per loop, so the
     shapes stay bounded and look the same after an hour as on load. */
  float w = uTime * 6.2831853 / ${LOOP_SECONDS}.0;
  float narrow = 1.0 - smoothstep(0.6, 1.2, uRes.x / uRes.y);
  float wave = 0.30 * sin(uv.x * 3.4 + w * 6.0 + 0.6)
    + 0.20 * sin(uv.x * 5.2 - w * 5.0 + 2.1);
  float ripple = 0.5 * sin(uv.x * 8.0 + uv.y * 2.0 - w * 8.0);
  float v;

  if (uVariant == 0) {
    float edge = mix(0.38, 0.57, smoothstep(0.0, 0.35, uv.x));
    edge = mix(edge, 0.57, narrow);
    /* The swell is wide at the sides and calmer behind the headline. */
    float swell = mix(0.15, 0.30, smoothstep(0.22, 0.5, abs(uv.x - 0.5)));
    edge += wave * mix(swell, 0.12, narrow) + ripple * 0.04;
    v = (uv.y - edge) / 0.40 + 0.10;
    /* Always reach the page colour at the bottom, however low the swell. */
    v = mix(v, max(v, 1.0), smoothstep(0.78, 0.99, uv.y));
  } else if (uVariant == 1) {
    /* Centre stays within 0.5 +/- 0.25, so with a half width of 0.24 the
       ribbon never touches the canvas edges and is never cut. */
    float line = 0.5 + (uv.x - 0.5) * 0.22 + wave * 0.21 + ripple * 0.07;
    v = abs(uv.y - line) / 0.24;
  } else {
    float dome = 4.0 * uv.x * (1.0 - uv.x);
    float edge = 0.62 - dome * 0.08 + wave * 0.12 + ripple * 0.03;
    edge = mix(edge, 0.60 + wave * 0.05, narrow);
    v = (edge - uv.y) / 0.34 + 0.10;
  }

  /* Slow light moving inside the navy. It tops out at blue, so white text
     on it keeps its contrast. */
  float bend = 0.9 * sin(uv.y * 2.6 - w * 4.0) + 0.6 * sin(uv.x * 2.2 + w * 3.0);
  float sheen = 0.5 + 0.5 * sin(uv.x * 4.2 + uv.y * 2.4 - w * 5.0 + bend);
  float breath = 0.75 + 0.25 * sin(uv.x * 2.0 - uv.y * 3.0 + w * 7.0);
  float light = sheen * sheen * sheen * breath;
  vec2 toPointer = (uv - uPointer) * vec2(uRes.x / uRes.y, 1.0);
  light = max(light * 0.7, exp(-dot(toPointer, toPointer) * 9.0) * 0.8);
  v = mix(v, max(v, 0.36), light);

  vec3 c = ramp(clamp(v, 0.0, 1.0));
  float body = 1.0 - smoothstep(0.75, 1.0, v);
  float grain = hash(gl_FragCoord.xy) - 0.5;
  float weave = sin((gl_FragCoord.x + gl_FragCoord.y) * 1.1) * 0.5;
  c += (grain * 0.035 + weave * 0.010) * body + grain * 0.004;
  gl_FragColor = vec4(c, 1.0);
}
`;

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return shader;
}

/** Decorative animated gradient. The CSS gradient behind it is the fallback. */
export function FlowGradient({ variant, className = "" }: FlowGradientProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const redrawRef = useRef<(() => void) | null>(null);
  const darkRef = useRef(false);
  const { theme } = useTheme();

  useEffect(() => {
    darkRef.current = theme === "dark";
    redrawRef.current?.();
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas?.getContext("webgl", { antialias: false, alpha: false });
    if (!canvas || !gl) return;

    const program = gl.createProgram();
    const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX);
    const fragment = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT);
    if (!program || !vertex || !fragment) return;
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW,
    );
    const position = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(program, "uRes");
    const uTime = gl.getUniformLocation(program, "uTime");
    const uPointer = gl.getUniformLocation(program, "uPointer");
    const uDark = gl.getUniformLocation(program, "uDark");
    gl.uniform1i(
      gl.getUniformLocation(program, "uVariant"),
      VARIANT_INDEX[variant],
    );

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let visible = false;
    // Starts far away, so there is no glow until the pointer moves.
    const pointer = { x: -9, y: -9 };
    const target = { x: -9, y: -9 };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !visible) return;
      const rect = canvas.getBoundingClientRect();
      target.x = (event.clientX - rect.left) / rect.width;
      target.y = (event.clientY - rect.top) / rect.height;
      if (pointer.x === -9) Object.assign(pointer, target);
    };
    if (!still) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
    }

    const draw = () => {
      pointer.x += (target.x - pointer.x) * 0.06;
      pointer.y += (target.y - pointer.y) * 0.06;
      gl.uniform2f(uPointer, pointer.x, pointer.y);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, still ? 0 : (performance.now() / 1000) % LOOP_SECONDS);
      gl.uniform1f(uDark, darkRef.current ? 1 : 0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const loop = () => {
      draw();
      frame = visible && !still ? requestAnimationFrame(loop) : 0;
    };

    const resize = new ResizeObserver(() => {
      // One sample per CSS pixel: the image is soft, so extra density is wasted.
      canvas.width = Math.max(1, canvas.clientWidth);
      canvas.height = Math.max(1, canvas.clientHeight);
      gl.viewport(0, 0, canvas.width, canvas.height);
      draw();
      canvas.style.opacity = "1";
    });
    resize.observe(canvas);

    const visibility = new IntersectionObserver((entries) => {
      // Entries can arrive batched; only the latest one is current.
      visible = entries[entries.length - 1].isIntersecting;
      if (visible && !frame) loop();
    });
    visibility.observe(canvas);
    redrawRef.current = draw;

    // Browsers may drop the context on long visits: show the CSS gradient then.
    const onContextLost = () => {
      visible = false;
      visibility.disconnect();
      resize.disconnect();
      canvas.style.opacity = "0";
    };
    canvas.addEventListener("webglcontextlost", onContextLost);

    return () => {
      visible = false;
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      resize.disconnect();
      visibility.disconnect();
      redrawRef.current = null;
      gl.deleteBuffer(buffer);
      gl.deleteShader(vertex);
      gl.deleteShader(fragment);
      gl.deleteProgram(program);
    };
  }, [variant]);

  return (
    <div
      aria-hidden
      className={`flow-gradient flow-gradient--${variant} ${className}`}
    >
      <canvas
        ref={canvasRef}
        className="size-full opacity-0 transition-opacity duration-500"
      />
    </div>
  );
}
