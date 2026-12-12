/* eslint-disable react-hooks/purity */
import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

const ParticleSphere = ({ color, radius, count, speedOffset }) => {
    const ref = useRef();
    
    const positions = useMemo(() => {
        const pos = new Float32Array(count * 3);
        for(let i = 0; i < count; i++) {
            const u = Math.random();
            const v = Math.random();
            const theta = u * 2.0 * Math.PI;
            const phi = Math.acos(2.0 * v - 1.0);
            
            // Add a slight variance to make it look like a fuzzy 'belt' or cloud
            const r = radius + (Math.random() - 0.5) * 0.6; 
            
            pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
            pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
            pos[i * 3 + 2] = r * Math.cos(phi);
        }
        return pos;
    }, [count, radius]);

    useFrame((state, delta) => {
        if (ref.current) {
            // Complex swirling rotation
            ref.current.rotation.x -= delta * speedOffset;
            ref.current.rotation.y -= delta * (speedOffset * 1.5);
            ref.current.rotation.z += delta * (speedOffset * 0.5);
            
            // Subtle rhythmic pulsing
            const pulse = 1 + Math.sin(state.clock.elapsedTime * 1.5 + speedOffset * 10) * 0.04;
            ref.current.scale.set(pulse, pulse, pulse);
        }
    });

    return (
        <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
            <PointMaterial 
                transparent 
                color={color} 
                size={0.06} 
                sizeAttenuation={true} 
                depthWrite={false} 
                blending={THREE.AdditiveBlending}
                opacity={0.8}
            />
        </Points>
    );
};

const DataParticles = ({ scores }) => {
    const acaScore = scores?.academic || 50;
    const finScore = scores?.finance || 50;
    const plaScore = scores?.placement || 50;

    // The higher the score, the denser the particle swarm
    const getCount = (score) => Math.floor(400 + (score / 100) * 2000);

    return (
        <group rotation={[Math.PI / 6, Math.PI / 8, 0]}>
            {/* Academic Particles (Blue) - Inner Core */}
            <ParticleSphere color="#3b82f6" radius={1.2} count={getCount(acaScore)} speedOffset={0.1} />
            
            {/* Finance Particles (Amber) - Middle Layer */}
            <ParticleSphere color="#f59e0b" radius={1.8} count={getCount(finScore)} speedOffset={0.15} />
            
            {/* Placement Particles (Emerald) - Outer Shell */}
            <ParticleSphere color="#10b981" radius={2.5} count={getCount(plaScore)} speedOffset={0.2} />
        </group>
    );
};

export default DataParticles;
