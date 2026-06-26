import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { Icosahedron, TorusKnot, Box, MeshDistortMaterial, Environment, Float } from '@react-three/drei';
import * as THREE from 'three';

// 1. AI-100: Energetic Gem
function Gem({ hovered }) {
  const meshRef = useRef();
  
  useFrame((state, delta) => {
    const targetScale = hovered ? 1.5 : 1.2;
    meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), delta * 5);
    meshRef.current.rotation.y += hovered ? delta * 3 : delta * 0.5;
    meshRef.current.rotation.x += delta * 0.5;
  });

  return (
    <Float speed={hovered ? 5 : 2} rotationIntensity={2} floatIntensity={2}>
      <Icosahedron ref={meshRef} args={[1, 0]}>
        <MeshDistortMaterial 
          color="#10b981" 
          emissive="#047857"
          emissiveIntensity={hovered ? 0.8 : 0.2}
          roughness={0.1}
          metalness={0.8}
          distort={hovered ? 0.4 : 0.1}
          speed={hovered ? 4 : 1}
        />
      </Icosahedron>
    </Float>
  );
}

// 2. AI-95: Reliable Ring
function Ring({ hovered }) {
  const meshRef = useRef();
  
  useFrame((state, delta) => {
    const targetScale = hovered ? 1.2 : 0.9;
    meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), delta * 5);
    meshRef.current.rotation.z -= hovered ? delta * 2 : delta * 0.5;
    meshRef.current.rotation.x += hovered ? delta * 1 : delta * 0.2;
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1}>
      <TorusKnot ref={meshRef} args={[0.8, 0.25, 128, 32]}>
        <meshPhysicalMaterial 
          color="#3b82f6"
          emissive="#1d4ed8"
          emissiveIntensity={hovered ? 0.6 : 0.2}
          roughness={0.1}
          metalness={0.5}
          clearcoat={1}
          clearcoatRoughness={0}
        />
      </TorusKnot>
    </Float>
  );
}

// 3. Diesel: Heavy Cube
function Cube({ hovered }) {
  const meshRef = useRef();
  
  useFrame((state, delta) => {
    const targetScale = hovered ? 1.4 : 1.1;
    meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), delta * 5);
    meshRef.current.rotation.y -= hovered ? delta * 0.5 : delta * 0.2;
    meshRef.current.rotation.x -= hovered ? delta * 0.3 : delta * 0.1;
  });

  return (
    <Float speed={1} rotationIntensity={0.5} floatIntensity={0.5}>
      <Box ref={meshRef} args={[1.5, 1.5, 1.5]}>
        <meshStandardMaterial 
          color="#1e1b4b"
          emissive="#3730a3"
          emissiveIntensity={hovered ? 0.5 : 0.1}
          roughness={0.4}
          metalness={0.9}
        />
      </Box>
    </Float>
  );
}

const fuels = [
  {
    id: 'ai100',
    title: 'EvoDrive АИ-100',
    subtitle: 'Максимальная производительность',
    desc: 'Премиальный высокооктановый бензин с уникальным пакетом моющих присадок. Раскрывает 100% мощности двигателя, очищает топливную систему и защищает от износа.',
    color: 'var(--accent-color)',
    Component: Gem
  },
  {
    id: 'ai95',
    title: 'EvoDrive АИ-95',
    subtitle: 'Надежность на каждый день',
    desc: 'Качественный бензин стандарта Евро-6 для любых современных автомобилей. Обеспечивает плавную работу двигателя, экономию топлива и уверенный разгон.',
    color: '#10b981',
    Component: Ring
  },
  {
    id: 'diesel',
    title: 'EvoDiesel Ultra',
    subtitle: 'Чистая тяга',
    desc: 'Инновационное дизельное топливо с повышенным цетановым числом. Гарантирует легкий пуск в любые морозы, тихую работу мотора и чистоту форсунок.',
    color: '#3b82f6',
    Component: Cube
  }
];

function FuelCard({ fuel, index }) {
  const [hovered, setHovered] = useState(false);
  const Model = fuel.Component;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="fuel-card"
      style={{ flex: 1, position: 'relative', overflow: 'hidden', padding: 0, display: 'flex', flexDirection: 'column' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* 3D Canvas Container */}
      <div style={{ height: '250px', width: '100%', position: 'relative', background: 'rgba(0,0,0,0.1)' }}>
        <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1.5} />
          <Model hovered={hovered} />
          <Environment preset="city" />
        </Canvas>
      </div>

      <div className="fuel-card-content" style={{ padding: '32px', flex: 1 }}>
        <div style={{ width: '60px', height: '6px', background: fuel.color, borderRadius: '3px', marginBottom: '24px' }}></div>
        <h3 style={{ fontSize: '2rem', marginBottom: '8px', zIndex: 10 }}>{fuel.title}</h3>
        <div style={{ color: fuel.color, fontWeight: 600, marginBottom: '20px' }}>{fuel.subtitle}</div>
        <p style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>{fuel.desc}</p>
      </div>
      
      {/* Animated Glow Behind Card */}
      <div className="fuel-glow" style={{ background: fuel.color }}></div>
    </motion.div>
  );
}

export default function Fuel() {
  return (
    <section id="fuel" className="container" style={{ padding: '100px 24px', position: 'relative', zIndex: 10 }}>
      <div style={{ textAlign: 'center', marginBottom: '80px' }}>
        <span className="text-gradient" style={{ fontWeight: 800, textTransform: 'uppercase', letterSpacing: '2px' }}>Энергия</span>
        <h2 className="title-section">Топливо нового поколения</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
          Мы предлагаем бескомпромиссные решения для любых типов двигателей. Будущее уже здесь.
        </p>
      </div>

      <div className="responsive-flex" style={{ alignItems: 'stretch' }}>
        {fuels.map((fuel, index) => (
          <FuelCard key={fuel.id} fuel={fuel} index={index} />
        ))}
      </div>
    </section>
  );
}
