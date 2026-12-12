import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial } from '@react-three/drei';

const FloatingOrb = ({ distort = 0.4, speed = 2 }) => {
    const meshRef = useRef();

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.2;
            meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
            meshRef.current.position.y = Math.sin(state.clock.getElapsedTime() * 2) * 0.2;
        }
    });

    return (
        <Sphere ref={meshRef} visible args={[1, 100, 200]} scale={2}>
            <MeshDistortMaterial
                color="#f59e0b" // Amber/Gold color
                attach="material"
                distort={distort * 0.5} // Less distortion, more spherical
                speed={speed * 0.5}
                roughness={0.1} // Very shiny
                metalness={1} // Metallic look
                emissive="#d97706"
                emissiveIntensity={0.2}
            />
        </Sphere>
    );
};

export default FloatingOrb;
