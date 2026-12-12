import React, { useEffect, useState } from 'react';
import { Outlet, Navigate, useLocation } from 'react-router-dom';
import useStore from '../../store/useStore';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import FloatingOrb from '../three/FloatingOrb';
import { Canvas } from '@react-three/fiber';
import { Toaster } from 'react-hot-toast';

const Layout = () => {
    const { user, token, fetchUser, scores } = useStore();
    const location = useLocation();
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    useEffect(() => {
        if (token && !user) {
            fetchUser();
        }
    }, [token, user, fetchUser]);

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    if (user && user.profileCompleted === false) {
        return <Navigate to="/onboarding" replace />;
    }

    // Orb slow pulsing color based on score
    const getOrbColor = (score) => {
        if (!score || score < 40) return '#ef4444'; // Red-400
        if (score < 70) return '#3b82f6'; // Blue-500
        return '#22D3EE'; // Primary Cyan
    };

    return (
        <div className="flex h-screen bg-background overflow-hidden relative font-sans text-gray-900 selection:bg-primary/30">
            {/* Subtle Gradient Background */}
            <div className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 via-background to-background" />

            {/* Top Right Mini 3D Orb representing Life Score (Global) */}
            <div className="absolute -top-10 -right-10 w-64 h-64 z-10 pointer-events-none opacity-60">
                <Canvas camera={{ position: [0, 0, 4] }}>
                    <ambientLight intensity={0.5} />
                    <pointLight position={[10, 10, 10]} intensity={1.5} color={getOrbColor(scores?.overall)} />
                    <FloatingOrb color={getOrbColor(scores?.overall)} distort={0.4} speed={0.8} />
                </Canvas>
            </div>

            {/* Sidebar Overlay to click-close */}
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/20 backdrop-blur-[2px] z-30"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <Sidebar isOpen={isSidebarOpen} setClosed={() => setIsSidebarOpen(false)} />

            {/* Global Toaster Configuration matching Light Theme */}
            <Toaster
                position="top-center"
                toastOptions={{
                    duration: 4000,
                    style: {
                        background: '#ffffff',
                        color: '#111827',
                        border: '1px solid #f3f4f6',
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                        borderRadius: '16px',
                        padding: '12px 24px',
                        fontSize: '14px',
                        fontWeight: '600'
                    },
                    success: {
                        iconTheme: { primary: '#10b981', secondary: '#ffffff' }
                    },
                    error: {
                        iconTheme: { primary: '#ef4444', secondary: '#ffffff' }
                    }
                }}
            />

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col min-w-0 z-20 overflow-hidden">
                <Navbar onMenuClick={() => setIsSidebarOpen(true)} />

                <main className="flex-1 overflow-y-auto custom-scrollbar p-6 lg:p-8">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={location.pathname}
                            initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
                            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                            exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
                            transition={{ duration: 0.3, ease: 'easeOut' }}
                            className="max-w-7xl mx-auto h-full"
                        >
                            <Outlet />
                        </motion.div>
                    </AnimatePresence>
                </main>
            </div>
        </div>
    );
};

export default Layout;
