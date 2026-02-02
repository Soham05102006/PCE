'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars, Text, Float, MeshDistortMaterial } from '@react-three/drei';
import { useRef, useState } from 'react';
import * as THREE from 'three';

function Building({ position, height, color }: { position: [number, number, number], height: number, color: string }) {
    return (
        <mesh position={[position[0], height / 2, position[2]]}>
            <boxGeometry args={[1, height, 1]} />
            <meshStandardMaterial color={color} />
        </mesh>
    );
}

function PollutionCloud({ position }: { position: [number, number, number] }) {
    const meshRef = useRef<THREE.Mesh>(null);
    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.position.y += Math.sin(state.clock.elapsedTime) * 0.005;
        }
    });

    return (
        <mesh ref={meshRef} position={position}>
            <sphereGeometry args={[0.5, 32, 32]} />
            <MeshDistortMaterial
                color="#555"
                speed={2}
                distort={0.4}
                radius={1}
                transparent
                opacity={0.6}
            />
        </mesh>
    );
}

function City() {
    const buildings = [];
    for (let i = -10; i < 10; i += 2) {
        for (let j = -10; j < 10; j += 2) {
            const height = Math.random() * 5 + 1;
            const color = height > 4 ? '#333' : '#666';
            buildings.push(<Building key={`${i}-${j}`} position={[i, 0, j]} height={height} color={color} />);
        }
    }

    const clouds = [];
    for (let i = 0; i < 20; i++) {
        clouds.push(
            <PollutionCloud
                key={i}
                position={[
                    (Math.random() - 0.5) * 20,
                    Math.random() * 5 + 2,
                    (Math.random() - 0.5) * 20
                ]}
            />
        );
    }

    return (
        <>
            <gridHelper args={[30, 30]} />
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} intensity={1} />
            {buildings}
            {clouds}
        </>
    );
}

export default function WelcomePortal() {
    return (
        <div className="relative w-full h-[600px] bg-zinc-950 rounded-2xl overflow-hidden border border-zinc-800">
            <div className="absolute top-6 left-6 z-10">
                <h2 className="text-3xl font-bold text-white mb-2">3D Eco-City Monitor</h2>
                <div className="flex gap-4">
                    <div className="bg-zinc-900/80 backdrop-blur px-4 py-2 rounded-lg border border-zinc-700">
                        <p className="text-zinc-500 text-xs uppercase tracking-wider">Air Quality</p>
                        <p className="text-red-400 font-mono text-xl">Poor (156 AQI)</p>
                    </div>
                    <div className="bg-zinc-900/80 backdrop-blur px-4 py-2 rounded-lg border border-zinc-700">
                        <p className="text-zinc-500 text-xs uppercase tracking-wider">Carbon Level</p>
                        <p className="text-orange-400 font-mono text-xl">412 PPM</p>
                    </div>
                </div>
            </div>

            <Canvas camera={{ position: [15, 15, 15], fov: 45 }}>
                <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
                <City />
                <OrbitControls enableZoom={true} autoRotate={true} autoRotateSpeed={0.5} />
            </Canvas>

            <div className="absolute bottom-6 right-6 z-10 max-w-xs text-right">
                <p className="text-zinc-400 text-sm">
                    Navigate the 3D model to inspect high pollution zones. Use the Simulation Lab to deploy cleaning drones.
                </p>
            </div>
        </div>
    );
}
