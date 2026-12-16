"use client";

import { useEffect, useRef } from "react";
import type { Material } from "three";

export default function RotatingGlobe() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let dispose = () => {};
    let cancelled = false;

    const start = async () => {
      const THREE = await import("three");
      if (cancelled || !host.current) return;

      const node = host.current;
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
      camera.position.z = 4.15;

      const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setClearColor(0x000000, 0);
      node.appendChild(renderer.domElement);

      const globeGroup = new THREE.Group();
      scene.add(globeGroup);

      const geometry = new THREE.SphereGeometry(1.32, 64, 64);
      const material = new THREE.MeshPhongMaterial({
        color: 0xffffff,
        shininess: 12,
        specular: new THREE.Color(0x254b45),
      });
      const earth = new THREE.Mesh(geometry, material);
      globeGroup.add(earth);

      const atmosphere = new THREE.Mesh(
        new THREE.SphereGeometry(1.365, 48, 48),
        new THREE.MeshBasicMaterial({ color: 0x9ccf9d, transparent: true, opacity: 0.12, side: THREE.BackSide })
      );
      globeGroup.add(atmosphere);

      scene.add(new THREE.AmbientLight(0xc8dfcf, 2.0));
      const key = new THREE.DirectionalLight(0xf2f4dc, 2.7);
      key.position.set(-3, 2, 4);
      scene.add(key);
      const rim = new THREE.PointLight(0x9bcf82, 22, 10);
      rim.position.set(3, -1, -2);
      scene.add(rim);

      const textureLoader = new THREE.TextureLoader();
      textureLoader.load(
        "https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg",
        (texture) => {
          if (cancelled) { texture.dispose(); return; }
          texture.colorSpace = THREE.SRGBColorSpace;
          material.map = texture;
          material.needsUpdate = true;
        },
        undefined,
        () => { material.color.set(0x789b80); }
      );

      const starsGeometry = new THREE.BufferGeometry();
      const starPositions = new Float32Array(360 * 3);
      for (let i = 0; i < 360; i++) {
        const radius = 2.2 + Math.random() * 2.5;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        starPositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
        starPositions[i * 3 + 1] = radius * Math.cos(phi);
        starPositions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
      }
      starsGeometry.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
      const stars = new THREE.Points(starsGeometry, new THREE.PointsMaterial({ color: 0xd6e8c9, size: 0.012, transparent: true, opacity: 0.62 }));
      scene.add(stars);

      const resize = () => {
        const width = Math.max(1, node.clientWidth);
        const height = Math.max(1, node.clientHeight);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height, false);
      };
      resize();
      const observer = new ResizeObserver(resize);
      observer.observe(node);

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let visible = true;
      const visibility = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
      visibility.observe(node);
      let frame = 0;
      const render = () => {
        if (visible && !document.hidden) {
          if (!reduced) {
            globeGroup.rotation.y += 0.0019;
            stars.rotation.y -= 0.00012;
          }
          renderer.render(scene, camera);
        }
        frame = requestAnimationFrame(render);
      };
      render();

      dispose = () => {
        cancelAnimationFrame(frame);
        observer.disconnect();
        visibility.disconnect();
        geometry.dispose();
        material.map?.dispose();
        material.dispose();
        atmosphere.geometry.dispose();
        (atmosphere.material as Material).dispose();
        starsGeometry.dispose();
        (stars.material as Material).dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    };

    start();
    return () => { cancelled = true; dispose(); };
  }, []);

  return (
    <div className="earth-experience" aria-label="A rotating three-dimensional globe of Earth">
      <div ref={host} className="earth-canvas" />
      <div className="earth-orbit earth-orbit-a" />
      <div className="earth-orbit earth-orbit-b" />
      <div className="earth-caption"><span className="earth-live-dot" /> ONE PLANET · COUNTLESS LIVING WORLDS</div>
      <span className="earth-coordinate earth-coordinate-north">EARTH / 001</span>
      <span className="earth-coordinate earth-coordinate-south">ROTATING FIELD STUDY</span>
    </div>
  );
}
