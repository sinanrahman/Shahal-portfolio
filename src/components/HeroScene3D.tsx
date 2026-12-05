import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export function HeroScene3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      42,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100,
    );
    camera.position.set(0, 0, 6.2);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // Studio Lighting Setup
    const ambient = new THREE.AmbientLight(0xffffff, 0.45);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const limeRimLight = new THREE.PointLight(0xb8ff2e, 7.5, 16);
    limeRimLight.position.set(-3.2, -2.0, 2.8);
    scene.add(limeRimLight);

    const coolFillLight = new THREE.PointLight(0x6e8bff, 3.2, 14);
    coolFillLight.position.set(3.5, 2.2, -2.5);
    scene.add(coolFillLight);

    // Master sculpture group
    const sculpture = new THREE.Group();
    scene.add(sculpture);

    // 1. Dark faceted obsidian crystal core
    const coreGeo = new THREE.IcosahedronGeometry(1.32, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x13161d,
      metalness: 0.85,
      roughness: 0.22,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    sculpture.add(coreMesh);

    // 2. Subtle lime wireframe lattice around core
    const wireGeo = new THREE.IcosahedronGeometry(1.38, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xb8ff2e,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    sculpture.add(wireMesh);

    // 3. Inner luminous nucleus
    const nucleusGeo = new THREE.OctahedronGeometry(0.56, 0);
    const nucleusMat = new THREE.MeshStandardMaterial({
      color: 0xb8ff2e,
      emissive: 0xb8ff2e,
      emissiveIntensity: 0.35,
      metalness: 0.3,
      roughness: 0.2,
      wireframe: true,
    });
    const nucleusMesh = new THREE.Mesh(nucleusGeo, nucleusMat);
    sculpture.add(nucleusMesh);

    // 4. Precision orbital gyroscopic rings
    const ringGeo1 = new THREE.TorusGeometry(2.05, 0.013, 16, 120);
    const ringMat1 = new THREE.MeshStandardMaterial({
      color: 0xe6ebf2,
      metalness: 0.9,
      roughness: 0.18,
      transparent: true,
      opacity: 0.65,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI * 0.34;
    ring1.rotation.y = Math.PI * 0.14;
    sculpture.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(2.38, 0.01, 12, 120);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0xb8ff2e,
      transparent: true,
      opacity: 0.42,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.x = -Math.PI * 0.28;
    ring2.rotation.z = Math.PI * 0.22;
    sculpture.add(ring2);

    // 5. Floating geometric satellite shards
    const shards: Array<{
      mesh: THREE.Mesh;
      radius: number;
      speed: number;
      phase: number;
      yAmp: number;
    }> = [];
    const shardGeo = new THREE.OctahedronGeometry(0.11, 0);
    for (let i = 0; i < 6; i++) {
      const isAccent = i % 2 === 0;
      const shardMat = new THREE.MeshStandardMaterial({
        color: isAccent ? 0xb8ff2e : 0xd8dee9,
        emissive: isAccent ? 0xb8ff2e : 0x000000,
        emissiveIntensity: isAccent ? 0.35 : 0,
        metalness: 0.8,
        roughness: 0.2,
      });
      const shard = new THREE.Mesh(shardGeo, shardMat);
      const scale = 0.7 + (i % 3) * 0.35;
      shard.scale.setScalar(scale);
      sculpture.add(shard);
      shards.push({
        mesh: shard,
        radius: 1.85 + (i % 3) * 0.35,
        speed: 0.35 + i * 0.08,
        phase: (i * Math.PI) / 3,
        yAmp: 0.45 + (i % 2) * 0.25,
      });
    }

    // 6. Subtle floating ambient particles
    const particleCount = 70;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 7.5;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 6.5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 4.5;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xb8ff2e,
      size: 0.032,
      transparent: true,
      opacity: 0.5,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Interactive pointer & drag state
    let targetPointerX = 0;
    let targetPointerY = 0;
    let currentPointerX = 0;
    let currentPointerY = 0;
    let isDragging = false;
    let dragVelocityX = 0;
    let dragVelocityY = 0;
    let prevX = 0;
    let prevY = 0;
    let isVisible = true;

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1);
      targetPointerX = Math.max(-1.2, Math.min(1.2, nx));
      targetPointerY = Math.max(-1.2, Math.min(1.2, ny));

      if (isDragging) {
        dragVelocityY += (e.clientX - prevX) * 0.0045;
        dragVelocityX += (e.clientY - prevY) * 0.0045;
        prevX = e.clientX;
        prevY = e.clientY;
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    container.addEventListener('pointermove', onPointerMove, { passive: true });
    container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 },
    );
    observer.observe(container);

    const handleResize = () => {
      if (!container) return;
      const width = container.clientWidth;
      const height = Math.max(container.clientHeight, 1);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const t = clock.getElapsedTime();

      currentPointerX += (targetPointerX - currentPointerX) * 0.055;
      currentPointerY += (targetPointerY - currentPointerY) * 0.055;

      dragVelocityX *= 0.94;
      dragVelocityY *= 0.94;

      coreMesh.rotation.y += 0.0035 + dragVelocityY;
      coreMesh.rotation.x += 0.0018 + dragVelocityX;
      wireMesh.rotation.copy(coreMesh.rotation);

      nucleusMesh.rotation.y = -t * 0.7;
      nucleusMesh.rotation.z = t * 0.4;

      ring1.rotation.z = t * 0.25;
      ring2.rotation.y = -t * 0.2;

      sculpture.rotation.y = currentPointerX * 0.35;
      sculpture.rotation.x = -currentPointerY * 0.25;
      sculpture.position.y = Math.sin(t * 1.15) * 0.12;

      shards.forEach((s) => {
        const angle = t * s.speed + s.phase;
        s.mesh.position.set(
          Math.cos(angle) * s.radius,
          Math.sin(angle * 1.4) * s.yAmp,
          Math.sin(angle) * s.radius * 0.75,
        );
        s.mesh.rotation.x = t * 1.1;
        s.mesh.rotation.y = t * 0.9;
      });

      particles.rotation.y = t * 0.03 + currentPointerX * 0.08;
      particles.rotation.x = currentPointerY * 0.06;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      resizeObserver.disconnect();
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);

      coreGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      nucleusGeo.dispose();
      nucleusMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      shardGeo.dispose();
      shards.forEach((s) => (s.mesh.material as THREE.Material).dispose());
      particleGeo.dispose();
      particleMat.dispose();

      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglFailed) {
    return (
      <div className="relative flex h-full min-h-[340px] w-full items-center justify-center">
        <div className="h-56 w-56 animate-pulse rounded-full border border-[#B8FF2E]/30 bg-radial from-[#B8FF2E]/15 via-transparent to-transparent" />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      data-cursor="DRAG"
      aria-label="Interactive 3D geometric sculpture"
      className="relative h-[360px] w-full cursor-grab active:cursor-grabbing sm:h-[430px] lg:h-[500px]"
    />
  );
}
