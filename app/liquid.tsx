"use client";

import { useEffect, useRef } from "react";

const VERTEX = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
// Same shape and colours as the CSS gradient behind it, bent by slow noise and by the mouse
const FRAGMENT = `precision highp float;
uniform vec2 size;uniform float time;uniform vec3 mouse;
float hash(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float flow(vec2 p){return noise(p)*.6+noise(p*2.1+7.)*.28+noise(p*4.3+3.)*.12;}
void main(){
vec2 uv=gl_FragCoord.xy/size;uv.y=1.-uv.y;
vec2 q=uv*vec2(size.x/size.y,1.)*1.7;
vec2 bend=vec2(flow(q+time*.09),flow(q+vec2(5.2,1.3)-time*.075))-.5;
vec2 away=(uv-mouse.xy)*vec2(size.x/size.y,1.);
float push=exp(-dot(away,away)*14.)*mouse.z;
float d=length((uv-vec2(.5,-.04))/vec2(1.3,.78));
d+=(flow(q*1.15+bend*2.6+time*.06)-.5)*.42+push*.2;
vec3 paper=vec3(.973,.98,1.);
vec3 c=mix(paper,vec3(.827,.871,1.),smoothstep(.46,.62,d));
c=mix(c,vec3(.498,.62,1.),smoothstep(.6,.82,d));
c=mix(c,vec3(.357,.502,1.),smoothstep(.8,1.02,d));
c=mix(c,vec3(.68,.6,1.),smoothstep(.55,.8,flow(q*.9-bend*2.-time*.05))*smoothstep(.62,.9,d)*.6);
c=mix(paper,c,smoothstep(.09,.42,1.-uv.y));
gl_FragColor=vec4(c+(hash(gl_FragCoord.xy)-.5)/200.,1.);}`;

function paint(canvas: HTMLCanvasElement) {
  // Machines without a graphics card keep the still CSS gradient
  const gl = canvas.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power", failIfMajorPerformanceCaveat: true });
  if (!gl) return;
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, "p");
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
  const size = gl.getUniformLocation(program, "size");
  const time = gl.getUniformLocation(program, "time");
  const mouse = gl.getUniformLocation(program, "mouse");

  const target = { x: 0.5, y: 0.6, on: 0 };
  const at = { ...target };
  const motion = matchMedia("(prefers-reduced-motion: no-preference)");
  let frame = 0;
  let visible = false;

  const fit = () => {
    // A gradient has no fine detail, so a third of the pixels is plenty
    canvas.width = Math.max(1, Math.round(canvas.clientWidth / 3));
    canvas.height = Math.max(1, Math.round(canvas.clientHeight / 3));
    gl.viewport(0, 0, canvas.width, canvas.height);
  };
  const draw = (now: number) => {
    frame = requestAnimationFrame(draw);
    at.x += (target.x - at.x) * 0.06;
    at.y += (target.y - at.y) * 0.06;
    at.on += (target.on - at.on) * 0.04;
    gl.uniform2f(size, canvas.width, canvas.height);
    gl.uniform1f(time, now / 1000);
    gl.uniform3f(mouse, at.x, at.y, at.on);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    canvas.dataset.on = "";
  };
  const toggle = () => {
    cancelAnimationFrame(frame);
    if (visible && motion.matches) frame = requestAnimationFrame(draw);
    else if (!motion.matches) delete canvas.dataset.on;
  };
  const point = (event: PointerEvent) => {
    if (!visible) return;
    const box = canvas.getBoundingClientRect();
    target.x = (event.clientX - box.left) / box.width;
    target.y = (event.clientY - box.top) / box.height;
    target.on = 1;
  };
  const lost = () => { cancelAnimationFrame(frame); delete canvas.dataset.on; };

  const resize = new ResizeObserver(fit);
  const watch = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; toggle(); });
  resize.observe(canvas);
  watch.observe(canvas);
  motion.addEventListener("change", toggle);
  addEventListener("pointermove", point, { passive: true });
  canvas.addEventListener("webglcontextlost", lost);
  return () => {
    cancelAnimationFrame(frame);
    resize.disconnect();
    watch.disconnect();
    motion.removeEventListener("change", toggle);
    removeEventListener("pointermove", point);
    canvas.removeEventListener("webglcontextlost", lost);
  };
}

/** The hero's blue gradient as a slow liquid that moves away from the mouse. */
export function Liquid() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => paint(canvas.current!), []);
  return <canvas ref={canvas} className="liquid" aria-hidden="true" />;
}
