import { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, Environment, Float } from '@react-three/drei';
import * as THREE from 'three';

function EnergyBlob({ theme }) {
  const meshRef = useRef();
  const materialRef = useRef();
  const [hovered, setHover] = useState(false);
  const lastPointer = useRef(new THREE.Vector2());
  const mouseVelocity = useRef(0);
  
  const isLight = theme === 'light';

  useFrame((state, delta) => {
    // 1. Calculate cursor velocity for "energy"
    const dx = state.pointer.x - lastPointer.current.x;
    const dy = state.pointer.y - lastPointer.current.y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    
    const targetEnergy = Math.min(distance * 15, 1.0);
    mouseVelocity.current = THREE.MathUtils.lerp(mouseVelocity.current, targetEnergy, delta * 10);
    lastPointer.current.copy(state.pointer);

    // 2. Parallax: Move gently towards cursor (reduced intensity, highly responsive)
    const targetPosX = state.pointer.x * 0.8; 
    const targetPosY = state.pointer.y * 0.8;
    meshRef.current.position.x = THREE.MathUtils.lerp(meshRef.current.position.x, targetPosX, delta * 10);
    meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, targetPosY, delta * 10);

    // 3. Point and Stretch towards cursor
    // Point at cursor in 3D space
    const targetPoint = new THREE.Vector3(state.pointer.x * 5, state.pointer.y * 5, 2);
    
    const dummy = new THREE.Object3D();
    dummy.position.copy(meshRef.current.position);
    dummy.lookAt(targetPoint);
    // Slerp very fast so it keeps up with the cursor
    meshRef.current.quaternion.slerp(dummy.quaternion, delta * 15);

    const distToMouse = Math.sqrt(state.pointer.x ** 2 + state.pointer.y ** 2);
    
    // Stretch Z-axis subtly (not all over the screen)
    const stretchZ = 1.0 + (distToMouse * 0.3) + (mouseVelocity.current * 0.1);

    const baseScale = isLight ? 2.0 : 1.8;
    const hoverScale = isLight ? 2.1 : 1.9;
    const targetScale = (hovered ? hoverScale : baseScale);
    
    // Fast scale lerp
    meshRef.current.scale.lerp(
      new THREE.Vector3(targetScale, targetScale, targetScale * stretchZ), 
      delta * 12
    );

    // 4. Material Distortion: Bends and boils based on cursor movement
    if (materialRef.current) {
      const baseDistort = hovered ? 0.6 : 0.35;
      const targetDistort = baseDistort + (mouseVelocity.current * 0.3);
      materialRef.current.distort = THREE.MathUtils.lerp(materialRef.current.distort, targetDistort, delta * 10);
      
      const baseSpeed = hovered ? 4 : (isLight ? 2 : 3);
      const targetSpeed = baseSpeed + (mouseVelocity.current * 5);
      materialRef.current.speed = THREE.MathUtils.lerp(materialRef.current.speed, targetSpeed, delta * 10);
    }
  });
  
  return (
    <Float speed={2} rotationIntensity={0} floatIntensity={1}>
      <Sphere 
        ref={meshRef} 
        args={[1, 64, 64]} 
        onPointerOver={(e) => {
          e.stopPropagation();
          document.body.style.cursor = 'pointer';
          setHover(true);
        }}
        onPointerOut={() => {
          document.body.style.cursor = 'auto';
          setHover(false);
        }}
      >
        <MeshDistortMaterial 
          ref={materialRef}
          color={isLight ? "#10b981" : "#3b82f6"} 
          envMapIntensity={isLight ? 0.8 : 2}
          clearcoat={1} 
          clearcoatRoughness={0} 
          metalness={isLight ? 0.1 : 0.8}
          roughness={isLight ? 0.2 : 0.4}
          distort={0.4}
          speed={isLight ? 2 : 4}
          opacity={isLight ? 0.6 : 0.9}
          transparent={true}
          emissive={isLight ? "#000000" : "#1e40af"}
          emissiveIntensity={isLight ? 0 : 0.5}
        />
      </Sphere>
    </Float>
  );
}

export default function Canvas3D({ theme }) {
  const [rootElement, setRootElement] = useState(null);

  useEffect(() => {
    setRootElement(document.getElementById('root'));
  }, []);

  return (
    <Canvas 
      eventSource={rootElement || undefined} 
      eventPrefix="client"
      camera={{ position: [0, 0, 5], fov: 45 }}
      style={{ pointerEvents: 'none' }}
    >
      <ambientLight intensity={theme === 'light' ? 1.5 : 0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1.5} />
      <directionalLight position={[-10, -10, -5]} intensity={0.5} color={theme === 'light' ? "#3b82f6" : "#8b5cf6"} />
      
      <group position={[2, 0, -2]}>
        <EnergyBlob theme={theme} />
      </group>
      
      <Environment preset="city" />
    </Canvas>
  );
}
