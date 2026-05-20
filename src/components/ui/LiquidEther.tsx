"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

type LiquidEtherProps = {
  colors?: string[];
  mouseForce?: number;
  cursorSize?: number;
  autoDemo?: boolean;
  autoSpeed?: number;
  resolution?: number;
  BFECC?: boolean;
  className?: string;
};

export function LiquidEther({
  colors = ["#FFB7B2", "#E8EFE8", "#EFEDF4"],
  mouseForce = 18,
  cursorSize = 120,
  autoDemo = true,
  autoSpeed = 0.4,
  resolution = 0.5,
  BFECC = true,
  className = "",
}: LiquidEtherProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const container = mount;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2) * resolution);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const palette = colors.map((color) => new THREE.Color(color));
    const uniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uResolution: { value: new THREE.Vector2(1, 1) },
      uColorA: { value: palette[0] ?? new THREE.Color("#FFB7B2") },
      uColorB: { value: palette[1] ?? new THREE.Color("#E8EFE8") },
      uColorC: { value: palette[2] ?? new THREE.Color("#EFEDF4") },
      uMouseForce: { value: mouseForce },
      uCursorSize: { value: cursorSize },
      uBFECC: { value: BFECC ? 1 : 0 },
    };

    const material = new THREE.ShaderMaterial({
      transparent: true,
      uniforms,
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position.xy, 0.0, 1.0);
        }
      `,
      fragmentShader: `
        precision highp float;

        varying vec2 vUv;
        uniform float uTime;
        uniform vec2 uMouse;
        uniform vec2 uResolution;
        uniform vec3 uColorA;
        uniform vec3 uColorB;
        uniform vec3 uColorC;
        uniform float uMouseForce;
        uniform float uCursorSize;
        uniform int uBFECC;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }

        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
            mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
            u.y
          );
        }

        float fbm(vec2 p) {
          float value = 0.0;
          float amplitude = 0.5;
          for (int i = 0; i < 5; i++) {
            value += amplitude * noise(p);
            p *= 2.02;
            amplitude *= 0.5;
          }
          return value;
        }

        void main() {
          vec2 uv = vUv;
          vec2 aspect = vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
          vec2 mouse = uMouse;
          float cursor = uCursorSize / max(max(uResolution.x, uResolution.y), 1.0);
          float dist = distance((uv - mouse) * aspect, vec2(0.0));
          float push = smoothstep(cursor, 0.0, dist) * (uMouseForce * 0.012);

          float t = uTime * 0.08;
          vec2 flow = vec2(
            fbm(uv * 3.0 + vec2(t, -t)),
            fbm(uv * 3.0 + vec2(-t, t))
          );
          vec2 warped = uv + (flow - 0.5) * (uBFECC == 1 ? 0.22 : 0.16);
          warped += normalize((uv - mouse) * aspect + 0.0001) * push;

          float a = fbm(warped * 4.0 + uTime * 0.05);
          float b = fbm(warped * 7.0 - uTime * 0.04);
          vec3 color = mix(uColorA, uColorB, smoothstep(0.15, 0.85, a));
          color = mix(color, uColorC, smoothstep(0.25, 0.95, b));
          float alpha = 0.62 + 0.24 * fbm(warped * 2.5 + uTime * 0.03);
          gl_FragColor = vec4(color, alpha);
        }
      `,
    });

    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
    scene.add(mesh);

    let width = 0;
    let height = 0;
    let frame = 0;
    const mouse = new THREE.Vector2(0.5, 0.5);

    function resize() {
      width = container.clientWidth || 1;
      height = container.clientHeight || 1;
      renderer.setSize(width, height, false);
      uniforms.uResolution.value.set(width, height);
    }

    function onPointerMove(event: PointerEvent) {
      const rect = container.getBoundingClientRect();
      mouse.set((event.clientX - rect.left) / rect.width, 1 - (event.clientY - rect.top) / rect.height);
    }

    function animate(time: number) {
      uniforms.uTime.value = time * 0.001;
      if (autoDemo) {
        const x = 0.5 + Math.cos(time * 0.00032 * autoSpeed) * 0.22;
        const y = 0.5 + Math.sin(time * 0.00046 * autoSpeed) * 0.18;
        uniforms.uMouse.value.lerp(new THREE.Vector2((mouse.x + x) / 2, (mouse.y + y) / 2), 0.04);
      } else {
        uniforms.uMouse.value.lerp(mouse, 0.08);
      }
      renderer.render(scene, camera);
      frame = requestAnimationFrame(animate);
    }

    resize();
    window.addEventListener("resize", resize);
    container.addEventListener("pointermove", onPointerMove);
    frame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      container.removeEventListener("pointermove", onPointerMove);
      mesh.geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [BFECC, autoDemo, autoSpeed, colors, cursorSize, mouseForce, resolution]);

  return <div ref={mountRef} className={`h-full w-full ${className}`} />;
}
