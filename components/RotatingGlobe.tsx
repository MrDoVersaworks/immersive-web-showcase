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
      const defaultZoom = 5.15;
      camera.position.z = defaultZoom;

      const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setClearColor(0x000000, 0);
      renderer.domElement.style.cssText = "display:block;width:100%;height:100%;background:transparent;border:0;outline:0";
      node.appendChild(renderer.domElement);

      const globeGroup = new THREE.Group();
      scene.add(globeGroup);

      const geometry = new THREE.SphereGeometry(1.22, 72, 72);
      const material = new THREE.MeshPhongMaterial({
        color: 0xffffff,
        shininess: 12,
        specular: new THREE.Color(0x254b45),
      });
      const earth = new THREE.Mesh(geometry, material);
      globeGroup.add(earth);

      const atmosphere = new THREE.Mesh(
        new THREE.SphereGeometry(1.265, 56, 56),
        new THREE.MeshBasicMaterial({ color: 0x9ccf9d, transparent: true, opacity: 0.12, side: THREE.BackSide, depthWrite: false })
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

      const pointers = new Map<number, { x: number; y: number }>();
      let pinchDistance = 0;
      let dragging = false;
      let lastX = 0, lastY = 0, velocityX = 0, velocityY = 0, activeUntil = 0;
      const clampZoom = (value: number) => THREE.MathUtils.clamp(value, 3.35, 7.2);
      const down = (e: PointerEvent) => {
        pointers.set(e.pointerId, {x:e.clientX,y:e.clientY});
        node.setPointerCapture(e.pointerId);
        dragging = true; lastX=e.clientX; lastY=e.clientY; velocityX=velocityY=0;
        activeUntil=performance.now()+1800;
        if(pointers.size===2){const [a,b]=[...pointers.values()];pinchDistance=Math.hypot(a.x-b.x,a.y-b.y);}
      };
      const move = (e: PointerEvent) => {
        if(!pointers.has(e.pointerId)) return;
        pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
        if(pointers.size===2){const [a,b]=[...pointers.values()];const d=Math.hypot(a.x-b.x,a.y-b.y);if(pinchDistance)camera.position.z=clampZoom(camera.position.z+(pinchDistance-d)*.008);pinchDistance=d;activeUntil=performance.now()+1800;return;}
        const dx=e.clientX-lastX,dy=e.clientY-lastY;
        globeGroup.rotation.y+=dx*.006;
        globeGroup.rotation.x=THREE.MathUtils.clamp(globeGroup.rotation.x+dy*.004,-1.15,1.15);
        velocityX=dx*.0009;velocityY=dy*.0006;lastX=e.clientX;lastY=e.clientY;activeUntil=performance.now()+1800;
      };
      const up = (e: PointerEvent) => {pointers.delete(e.pointerId);if(pointers.size<2)pinchDistance=0;dragging=pointers.size>0;activeUntil=performance.now()+1800;};
      const wheel = (e: WheelEvent) => {e.preventDefault();camera.position.z=clampZoom(camera.position.z+e.deltaY*.003);activeUntil=performance.now()+1800;};
      const reset = () => {camera.position.z=defaultZoom;globeGroup.rotation.set(0,0,0);velocityX=velocityY=0;};
      node.addEventListener("pointerdown",down);node.addEventListener("pointermove",move);
      node.addEventListener("pointerup",up);node.addEventListener("pointercancel",up);
      node.addEventListener("wheel",wheel,{passive:false});node.addEventListener("dblclick",reset);

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let visible = true;
      const visibility = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
      visibility.observe(node);
      let frame = 0;
      const render = () => {
        if (visible && !document.hidden) {
          const userActive = dragging || performance.now() < activeUntil;
          if (!reduced && !userActive) {
            globeGroup.rotation.y += 0.0014 + velocityX;
            globeGroup.rotation.x += velocityY;
            velocityX *= 0.94;
            velocityY *= 0.94;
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
        node.removeEventListener("pointerdown",down);node.removeEventListener("pointermove",move);
        node.removeEventListener("pointerup",up);node.removeEventListener("pointercancel",up);
        node.removeEventListener("wheel",wheel);node.removeEventListener("dblclick",reset);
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
      <span className="earth-coordinate earth-coordinate-south">DOUBLE-CLICK TO RESET</span>
    </div>
  );
}
