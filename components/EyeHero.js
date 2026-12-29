"use client";
import { useEffect, useRef } from "react";
import FRAG from "./irisShader";
import { motion, MotionConfig, useMotionValue, useSpring, useScroll, useTransform } from "framer-motion";

export default function EyeHero({ doctorCount = 9 }) {
  const canvas = useRef(null);
  const rx = useSpring(useMotionValue(0), { stiffness: 60, damping: 14 });
  const ry = useSpring(useMotionValue(0), { stiffness: 60, damping: 14 });
  const { scrollY } = useScroll();
  const scale = useTransform(scrollY, [0, 700], [1, 1.25]);

  useEffect(() => {
    const move = e => { ry.set((e.clientX / innerWidth - .5) * 18); rx.set((.5 - e.clientY / innerHeight) * 14); };
    addEventListener("pointermove", move);
    const c = canvas.current;
    const gl = c?.getContext("webgl", { premultipliedAlpha: true });
    let id;
    if (gl) {
      c.width = c.height = Math.min(1200, Math.round(c.clientWidth * devicePixelRatio));
      const prog = gl.createProgram();
      for (const [type, src] of [[gl.VERTEX_SHADER, "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}"], [gl.FRAGMENT_SHADER, FRAG]]) {
        const s = gl.createShader(type);
        gl.shaderSource(s, src); gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s));
        gl.attachShader(prog, s);
      }
      gl.linkProgram(prog); gl.useProgram(prog);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      const [res, time, look] = ["res", "t", "look"].map(n => gl.getUniformLocation(prog, n));
      const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
      let painted = false;
      const draw = ms => {
        gl.viewport(0, 0, c.width, c.height);
        gl.uniform2f(res, c.width, c.height);
        gl.uniform1f(time, still ? 4 : ms / 1000);
        gl.uniform2f(look, ry.get() / 9, rx.get() / 7);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        if (!painted) {
          c.classList.remove("fallback");
          painted = true;
        }
        if (!still) id = requestAnimationFrame(draw);
      };
      id = requestAnimationFrame(draw);
    }
    return () => { removeEventListener("pointermove", move); cancelAnimationFrame(id); };
  }, [rx, ry]);

  return (
    <MotionConfig reducedMotion="user">
      <motion.div className="eye" style={{ scale }}>
        <canvas ref={canvas} className="fallback" role="img" aria-label="PMDC-verified specialist eye surgeon examining a patient with advanced ophthalmic laser diagnostic equipment in Pakistan" />
        <div className="stat one"><b>{doctorCount}</b>surgeons profiled in this guide</div>
        <div className="stat two"><b>5</b>cities: Rawalpindi, Islamabad, Lahore, Karachi and Peshawar</div>
      </motion.div>
    </MotionConfig>
  );
}
