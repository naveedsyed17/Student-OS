import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Torus, Float } from '@react-three/drei';

const Ring = ({ radius, tube, color, speed, rotationOffset }) => {
    const meshRef = useRef();

    useFrame((state, delta) => {
        if (meshRef.current) {
            meshRef.current.rotation.x += delta * speed * 0.3;
            meshRef.current.rotation.y += delta * speed * 0.8;
            meshRef.current.rotation.z += delta * speed * 0.5;
        }
    });

    return (
        <React.Fragment>
            <Torus ref={meshRef} args={[radius, tube, 32, 100]} rotation={rotationOffset}>
                <meshStandardMaterial 
                    color={color} 
                    metalness={0.9} 
                    roughness={0.1} 
                    emissive={color} 
                    emissiveIntensity={0.6} 
                />
            </Torus>
            {/* Subtle glow layer behind */}
            <Torus args={[radius, tube * 1.5, 16, 100]} rotation={rotationOffset}>
                <meshBasicMaterial color={color} transparent opacity={0.1} />
            </Torus>
        </React.Fragment>
    );
};

const DynamicLifeRings = ({ scores }) => {
    const acaScore = scores?.academic || 50;
    const finScore = scores?.finance || 50;
    const plaScore = scores?.placement || 50;

    // Speeds based on score - more score = faster spin
    const getSpeed = (score) => 0.5 + (score / 100) * 1.5;

    return (
        <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
            <group rotation={[0.2, -0.2, 0]}>
                {/* Academics - Blue (Inner) */}
                <Ring radius={1.2} tube={0.06} color="#3b82f6" speed={getSpeed(acaScore)} rotationOffset={[Math.PI / 4, 0, 0]} />
                
                {/* Finance - Amber (Middle) */}
                <Ring radius={1.7} tube={0.06} color="#f59e0b" speed={getSpeed(finScore)} rotationOffset={[0, Math.PI / 3, 0]} />
                
                {/* Placement - Emerald (Outer) */}
                <Ring radius={2.2} tube={0.06} color="#10b981" speed={getSpeed(plaScore)} rotationOffset={[Math.PI / 6, Math.PI / 6, 0]} />
            </group>
        </Float>
    );
};

export default DynamicLifeRings;
