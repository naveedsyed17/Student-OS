import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Icosahedron, Box, Torus } from '@react-three/drei';

const Shape = ({ type, color, speed, distort }) => {
    const meshRef = useRef();

    useFrame((state, delta) => {
        if (meshRef.current) {
            meshRef.current.rotation.x += delta * speed;
            meshRef.current.rotation.y += delta * speed;
        }
    });

    const material = distort ? (
        <MeshDistortMaterial color={color} speed={speed * 2} distort={0.4} radius={1} />
    ) : (
        <meshStandardMaterial color={color} metalness={0.6} roughness={0.2} transparent opacity={0.8} />
    );

    return (
        <Float speed={speed * 1.5} rotationIntensity={1} floatIntensity={2}>
            {type === 'icosahedron' && <Icosahedron ref={meshRef} args={[1.5, 0]}>{material}</Icosahedron>}
            {type === 'box' && <Box ref={meshRef} args={[1.8, 1.8, 1.8]}>{material}</Box>}
            {type === 'torus' && <Torus ref={meshRef} args={[1.2, 0.4, 16, 32]}>{material}</Torus>}
        </Float>
    );
};

const Dynamic3DIcon = ({ type = 'icosahedron', color = '#00F0FF', speed = 0.5, distort = false, className = "h-40 w-40" }) => {
    return (
        <div className={className}>
            <Canvas camera={{ position: [0, 0, 4], fov: 45 }}>
                <ambientLight intensity={0.5} />
                <directionalLight position={[2, 2, 2]} intensity={1.5} />
                <pointLight position={[-2, -2, -2]} color={color} intensity={2} />
                <Shape type={type} color={color} speed={speed} distort={distort} />
            </Canvas>
        </div>
    );
};

export default Dynamic3DIcon;
