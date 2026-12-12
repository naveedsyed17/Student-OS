import React, { useEffect } from 'react';
import useStore from '../store/useStore';
import { motion } from 'framer-motion';
import { Wallet, GraduationCap, Briefcase, HeartPulse } from 'lucide-react';
import StatCard from '../components/ui/StatCard';
import { Link } from 'react-router-dom';
import Card from '../components/ui/Card';
import DataParticles from '../components/three/DataParticles';
import { Canvas } from '@react-three/fiber';
import { DashboardSkeleton } from '../components/ui/Skeleton';
import CountUp from 'react-countup';

const Dashboard = () => {
    const { user, finance, placement, lifeBalance, fetchModules, isLoading, error, scores } = useStore();

    useEffect(() => {
        fetchModules();
    }, [fetchModules]);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
    };

    if (isLoading) return <DashboardSkeleton />;

    if (error) {
        return (
            <div className="p-4 bg-red-500/10 border border-red-500/50 rounded-2xl text-red-400">
                Error loading dashboard data: {error}
            </div>
        );
    }

    return (
        <div className="space-y-8 pb-10">
            {/* Header Section */}
            <div>
                <h1 className="text-4xl font-extrabold text-gray-900 mb-2 tracking-tight font-display flex items-center gap-2">
                    Good morning, {user?.name || 'Student'} <span className="text-3xl">👋</span>
                </h1>
                <p className="text-gray-500 text-lg">Here's your productivity overview for today.</p>
            </div>

            {/* Main Life Score Widget */}
            <Card className="relative overflow-hidden pt-8 pb-12 px-6 lg:px-12 bg-white/60">
                <div className="absolute top-6 left-6 z-10">
                    <h2 className="text-2xl font-bold text-gray-900 font-display">Your Life Score</h2>
                    <p className="text-gray-500 text-sm mt-1">Based on all your activities</p>
                </div>

                {/* 3D Orb Centerpiece */}
                <div className="flex justify-center items-center h-[300px] mt-4 relative z-0">
                    <div className="w-80 h-80 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                        <Canvas camera={{ position: [0, 0, 6] }}>
                            <ambientLight intensity={0.6} />
                            <pointLight position={[10, 10, 10]} intensity={1.5} color="#fff" />
                            <pointLight position={[-10, -10, -10]} intensity={0.5} color="#fbbf24" />
                            <DataParticles scores={scores} />
                        </Canvas>
                    </div>
                </div>

                <div className="relative z-10 text-center -mt-6">
                    <div className="inline-flex items-baseline justify-center">
                        <span className="text-7xl font-extrabold text-gray-900 tracking-tighter font-display">{scores?.overall || 0}</span>
                        <span className="text-2xl text-gray-500 font-medium ml-1">/100</span>
                    </div>
                </div>

                {/* Progress Bars Breakdown */}
                <div className="mt-12 space-y-4 max-w-2xl mx-auto">
                    <ProgressBar label="Academics" value={scores?.academic || 0} colorClass="bg-blue-500" />
                    <ProgressBar label="Finance" value={scores?.finance || 0} colorClass="bg-amber-500" />
                    <ProgressBar label="Placement" value={scores?.placement || 0} colorClass="bg-emerald-500" />
                </div>
            </Card>

            {/* 4 Summary Insight Cards */}
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
                {/* Finance Insight Card */}
                <Card className="hover:-translate-y-1 transition-transform border border-gray-100 bg-white shadow-sm flex flex-col justify-between p-6 h-[180px]">
                    <div className="flex justify-between items-start mb-6">
                        <span className="text-xs font-bold text-amber-700 bg-amber-100 px-3 py-1 rounded-full">Finance</span>
                        <span className="text-2xl">💰</span>
                    </div>
                    <div>
                        <div className="text-4xl font-black text-gray-900 tracking-tight font-display mb-1 flex items-baseline">
                            <span className="text-2xl mr-1 font-sans">₹</span>
                            <CountUp end={(finance?.income?.reduce((a, c) => a + c.amount, 0) || 0) - (finance?.expenses?.reduce((a, c) => a + c.amount, 0) || 0)} duration={2} separator="," />
                        </div>
                        <p className="text-sm text-gray-500 font-medium">Saved this month</p>
                    </div>
                </Card>

                {/* Academics Insight Card */}
                <Card className="hover:-translate-y-1 transition-transform border border-gray-100 bg-white shadow-sm flex flex-col justify-between p-6 h-[180px]">
                    <div className="flex justify-between items-start mb-6">
                        <span className="text-xs font-bold text-blue-700 bg-blue-100 px-3 py-1 rounded-full">Academics</span>
                        <span className="text-2xl">📚</span>
                    </div>
                    <div>
                        <div className="text-4xl font-black text-gray-900 tracking-tight font-display mb-1 flex items-baseline">
                            <CountUp end={scores?.academic || 0} duration={2} />
                            <span className="text-2xl ml-1 font-sans text-gray-400">%</span>
                        </div>
                        <p className="text-sm text-gray-500 font-medium">Average attendance</p>
                    </div>
                </Card>

                {/* Placement Insight Card */}
                <Card className="hover:-translate-y-1 transition-transform border border-gray-100 bg-white shadow-sm flex flex-col justify-between p-6 h-[180px]">
                    <div className="flex justify-between items-start mb-6">
                        <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full">Placement</span>
                        <span className="text-2xl">💼</span>
                    </div>
                    <div>
                        <div className="text-4xl font-black text-gray-900 tracking-tight font-display mb-1 flex items-baseline">
                            <CountUp end={placement?.companiesPreparing?.filter(c => c.status !== 'Preparing').length || 0} duration={2} />
                        </div>
                        <p className="text-sm text-gray-500 font-medium">Applications sent</p>
                    </div>
                </Card>

                {/* Wellness Insight Card */}
                <Card className="hover:-translate-y-1 transition-transform border border-gray-100 bg-white shadow-sm flex flex-col justify-between p-6 h-[180px]">
                    <div className="flex justify-between items-start mb-6">
                        <span className="text-xs font-bold text-orange-700 bg-orange-100 px-3 py-1 rounded-full">Wellness</span>
                        <span className="text-2xl">😴</span>
                    </div>
                    <div>
                        <div className="text-4xl font-black text-gray-900 tracking-tight font-display mb-1 flex items-baseline">
                            <CountUp end={lifeBalance?.sleepHours?.length > 0 ? (lifeBalance.sleepHours.reduce((a, c) => a + c.hours, 0) / lifeBalance.sleepHours.length) : 0} decimals={1} duration={2} />
                            <span className="text-2xl ml-1 font-sans text-gray-400">h</span>
                        </div>
                        <p className="text-sm text-gray-500 font-medium">Avg sleep this week</p>
                    </div>
                </Card>
            </motion.div>

            {/* Quick Actions / Modules Section */}
            <h2 className="text-xl font-bold text-gray-900 mt-10 mb-6 font-display">Explore Modules</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <ModuleQuickLink
                    to="/finance"
                    title="Manage Finances"
                    desc="Track your daily expenses, manage budgets, and review monthly savings goals."
                    icon="💰"
                />
                <ModuleQuickLink
                    to="/academic"
                    title="Academic Hub"
                    desc="View upcoming assignments, manage subjects, and monitor your attendance."
                    icon="📚"
                />
                <ModuleQuickLink
                    to="/placement"
                    title="Placement Board"
                    desc="Update your Kanban board, track DSA progress, and log mock interviews."
                    icon="💼"
                />
                <ModuleQuickLink
                    to="/life"
                    title="Life Balance Engine"
                    desc="Log your mood, track sleep and study hours, and monitor overall wellbeing."
                    icon="😴"
                />
            </div>
        </div>
    );
};

const ModuleQuickLink = ({ to, title, desc, icon }) => (
    <Link to={to} className="block group">
        <Card className="h-full group-hover:-translate-y-1 transition-transform duration-300">
            <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-orange-50 flex items-center justify-center text-2xl group-hover:bg-orange-100 transition-colors">
                    {icon}
                </div>
                <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-primary transition-colors">{title}</h3>
                    <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
                </div>
            </div>
        </Card>
    </Link>
);

const ProgressBar = ({ label, value, colorClass }) => {
    // Determine light badge bg based on the color class for visual pairing
    const badgeColor = colorClass.includes('blue') ? 'bg-blue-100 text-blue-600' :
        colorClass.includes('amber') ? 'bg-amber-100 text-amber-700' :
            'bg-emerald-100 text-emerald-700';

    return (
        <div className="flex items-center gap-4">
            <div className={`w-28 text-center py-1 px-3 rounded-full text-xs font-semibold ${badgeColor}`}>
                {label}
            </div>
            <div className="flex-1 h-3 bg-gray-200 rounded-full overflow-hidden">
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${value}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className={`h-full ${colorClass} rounded-full`}
                />
            </div>
            <div className="w-8 text-right text-gray-600 font-medium text-sm">
                {value}
            </div>
        </div>
    );
};

export default Dashboard;
