import React, { useState, useMemo } from 'react';
import useStore from '../store/useStore';
import api from '../api/axios';
import {
    BarChart, Bar, Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
    XAxis, YAxis, Tooltip, ResponsiveContainer
} from 'recharts';
import { Moon, BookOpen, Dumbbell, Smile, Plus, Flame, Droplets, Brain } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

// Helper components mapping
const icons = {
    '🌅': <span className="text-xl">🌅</span>,
    '📖': <span className="text-xl">📖</span>,
    '🧘': <span className="text-xl">🧘</span>,
    '💧': <span className="text-xl">💧</span>,
};

const getLast7Days = () => {
    const days = [];
    for (let i = 6; i >= 0; i--) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        d.setHours(0, 0, 0, 0);
        days.push(d);
    }
    return days;
};

const getDayName = (date) => ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][date.getDay()];

const LifeBalance = () => {
    const { lifeBalance, refetchLife, isLoading } = useStore();

    const [sleep, setSleep] = useState('');
    const [study, setStudy] = useState('');
    const [workout, setWorkout] = useState({ type: '', durationMinutes: '' });
    const [mood, setMood] = useState({ score: 5, note: '' });

    const handleLogSleep = async (e) => {
        e.preventDefault();
        try {
            await api.post('/life/sleep', { hours: Number(sleep) });
            setSleep('');
            refetchLife();
            toast.success('Sleep logged!');
        } catch {
            toast.error('Failed to log sleep.');
        }
    };

    const handleLogStudy = async (e) => {
        e.preventDefault();
        try {
            await api.post('/life/study', { hours: Number(study) });
            setStudy('');
            refetchLife();
            toast.success('Deep work logged!');
        } catch {
            toast.error('Failed to log study.');
        }
    };

    const handleLogWorkout = async (e) => {
        e.preventDefault();
        try {
            await api.post('/life/workout', { type: workout.type, durationMinutes: Number(workout.durationMinutes) });
            setWorkout({ type: '', durationMinutes: '' });
            refetchLife();
            toast.success('Workout logged!');
        } catch {
            toast.error('Failed to log workout.');
        }
    };

    const handleLogMood = async (e) => {
        e.preventDefault();
        try {
            await api.post('/life/mood', { score: Number(mood.score), note: mood.note });
            setMood({ score: 5, note: '' });
            refetchLife();
            toast.success('Mood logged!');
        } catch {
            toast.error('Error saving mood.');
        }
    };

    const handleHabitClick = async (habitId) => {
        try {
            await api.post('/life/habits', { habitId });
            refetchLife();
            // Optional: minimal toast for habit click wouldn't hurt, or silent for flow
        } catch {
            toast.error('Error updating habit');
        }
    };

    // Calculate derived stats
    const stats = useMemo(() => {
        if (!lifeBalance) return { avgSleep: 0, avgStudy: 0, weeklyWorkouts: 0, avgMood: 0, weeklyData: [], radarData: [], todayLogs: {} };

        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

        // Averages calculation for the past 7 days
        const recentSleep = lifeBalance.sleepHours?.filter(s => new Date(s.date) >= sevenDaysAgo) || [];
        const avgSleep = recentSleep.length ? recentSleep.reduce((a, b) => a + b.hours, 0) / recentSleep.length : 0;

        const recentStudy = lifeBalance.studyHours?.filter(s => new Date(s.date) >= sevenDaysAgo) || [];
        const avgStudy = recentStudy.length ? recentStudy.reduce((a, b) => a + b.hours, 0) / recentStudy.length : 0;

        const recentWorkouts = lifeBalance.workouts?.filter(w => new Date(w.date) >= sevenDaysAgo) || [];
        const weeklyWorkouts = recentWorkouts.length;

        const recentMood = lifeBalance.moodLogs?.filter(m => new Date(m.date) >= sevenDaysAgo) || [];
        const avgMood = recentMood.length ? recentMood.reduce((a, b) => a + b.score, 0) / recentMood.length : 0;

        // Today's Logs specifically
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const getTodayVal = (arr, key) => {
            if (!arr) return null;
            const todayLogs = arr.filter(item => {
                const d = new Date(item.date);
                d.setHours(0, 0, 0, 0);
                return d.getTime() === today.getTime();
            });
            if (todayLogs.length === 0) return null;

            if (key === 'hours') {
                return todayLogs.reduce((acc, log) => acc + log[key], 0);
            }
            return todayLogs[todayLogs.length - 1][key];
        };

        const todayLogs = {
            sleep: getTodayVal(lifeBalance.sleepHours, 'hours'),
            study: getTodayVal(lifeBalance.studyHours, 'hours'),
            workout: lifeBalance.workouts?.find(w => new Date(w.date) >= today) ? 'Done' : null,
            mood: getTodayVal(lifeBalance.moodLogs, 'score')
        };

        // Chart Data formatting
        const last7 = getLast7Days();
        const weeklyData = last7.map(day => {
            const ts = day.getTime();

            const sumHours = (arr) => {
                if (!arr) return 0;
                return arr.filter(x => {
                    const d = new Date(x.date);
                    d.setHours(0, 0, 0, 0);
                    return d.getTime() === ts;
                }).reduce((acc, log) => acc + (log.hours || 0), 0);
            };

            const slp = sumHours(lifeBalance.sleepHours);
            const std = sumHours(lifeBalance.studyHours);

            const mds = lifeBalance.moodLogs?.filter(x => {
                const d = new Date(x.date);
                d.setHours(0, 0, 0, 0);
                return d.getTime() === ts;
            });
            const mdObj = mds && mds.length > 0 ? mds[mds.length - 1] : null;

            return {
                day: getDayName(day),
                sleep: slp,
                study: std,
                moodScore: mdObj ? mdObj.score : 0,
                fullDate: day
            };
        });

        // Radar Chart Data: normalized roughly out of 100 for visual scale
        const radarData = [
            { subject: 'Sleep', A: Math.min((avgSleep / 8) * 100, 100) },
            { subject: 'Study', A: Math.min((avgStudy / 6) * 100, 100) },
            { subject: 'Exercise', A: Math.min((weeklyWorkouts / 4) * 100, 100) },
            { subject: 'Mood', A: (avgMood / 10) * 100 },
            { subject: 'Social', A: 70 }, // Placeholder since we don't track social
            { subject: 'Nutrition', A: 60 }, // Placeholder
        ];

        return { avgSleep, avgStudy, weeklyWorkouts, avgMood, weeklyData, radarData, todayLogs };
    }, [lifeBalance]);

    if (isLoading) {
        return (
            <div className="flex h-[80vh] items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-primary"></div>
            </div>
        );
    }

    const { avgSleep, avgStudy, weeklyWorkouts, avgMood, weeklyData, radarData, todayLogs } = stats;

    const getMoodEmoji = (score) => {
        if (!score) return '😐';
        if (score >= 8) return '😄';
        if (score >= 6) return '🙂';
        if (score >= 4) return '😕';
        return '😫';
    };

    return (
        <div className="min-h-screen bg-[#FAF8F5] pb-20 font-sans text-[#1D212B]">
            <div className="max-w-7xl mx-auto space-y-8">

                {/* Header */}
                <div className="flex justify-between items-end">
                    <div>
                        <h1 className="text-[36px] font-bold text-[#1D212B] font-display tracking-tight leading-none mb-2">Life Balance</h1>
                        <p className="text-[#737B8C] font-medium text-sm">Maintain your well-being</p>
                    </div>
                </div>

                {/* Top Metrics Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {/* Sleep */}
                    <div className="bg-white rounded-[16px] p-5 shadow-[0_2px_10px_rgba(0,0,0,0.02)] border border-[#EAE7E1] hover:bg-[#F3F4F6]/60 transition-colors duration-200">
                        <div className="flex justify-between items-start mb-4">
                            <div className="w-10 h-10 rounded-xl bg-[#408FDD]/15 flex items-center justify-center text-[#408FDD]">
                                <Moon size={20} strokeWidth={2.5} />
                            </div>
                            <span className="text-2xl font-bold font-display">{avgSleep.toFixed(1)}h</span>
                        </div>
                        <div className="flex justify-between items-end">
                            <p className="text-[13px] text-[#737B8C] font-semibold">per night</p>
                            <span className="text-xl">🌙</span>
                        </div>
                    </div>
                    {/* Study */}
                    <div className="bg-white rounded-[16px] p-5 shadow-[0_2px_10px_rgba(0,0,0,0.02)] border border-[#EAE7E1] hover:bg-[#F3F4F6]/60 transition-colors duration-200">
                        <div className="flex justify-between items-start mb-4">
                            <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center text-primary">
                                <Brain size={20} strokeWidth={2.5} />
                            </div>
                            <span className="text-2xl font-bold font-display">{avgStudy.toFixed(1)}h</span>
                        </div>
                        <div className="flex justify-between items-end">
                            <p className="text-[13px] text-[#737B8C] font-semibold">daily average</p>
                            <span className="text-xl">🧠</span>
                        </div>
                    </div>
                    {/* Workouts */}
                    <div className="bg-white rounded-[16px] p-5 shadow-[0_2px_10px_rgba(0,0,0,0.02)] border border-[#EAE7E1] hover:bg-[#F3F4F6]/60 transition-colors duration-200">
                        <div className="flex justify-between items-start mb-4">
                            <div className="w-10 h-10 rounded-xl bg-[#34B77A]/15 flex items-center justify-center text-[#34B77A]">
                                <Dumbbell size={20} strokeWidth={2.5} />
                            </div>
                            <span className="text-2xl font-bold font-display">{weeklyWorkouts}</span>
                        </div>
                        <div className="flex justify-between items-end">
                            <p className="text-[13px] text-[#737B8C] font-semibold">this week</p>
                            <span className="text-xl">💪</span>
                        </div>
                    </div>
                    {/* Mood */}
                    <div className="bg-white rounded-[16px] p-5 shadow-[0_2px_10px_rgba(0,0,0,0.02)] border border-[#EAE7E1] hover:bg-[#F3F4F6]/60 transition-colors duration-200">
                        <div className="flex justify-between items-start mb-4">
                            <div className="w-10 h-10 rounded-xl bg-[#F6AA28]/15 flex items-center justify-center text-[#F6AA28]">
                                <Smile size={20} strokeWidth={2.5} />
                            </div>
                            <span className="text-2xl font-bold font-display">{getMoodEmoji(avgMood)}</span>
                        </div>
                        <div className="flex justify-between items-end">
                            <p className="text-[13px] text-[#737B8C] font-semibold">avg this week</p>
                            {/* Visual balance */}
                        </div>
                    </div>
                </div>

                {/* Charts Area */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 bg-white rounded-[16px] p-6 shadow-[0_2px_10px_rgba(0,0,0,0.02)] border border-[#EAE7E1]">
                        <h3 className="text-lg font-bold font-display mb-6">Activity Trends</h3>
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={weeklyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                    <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 13, fill: '#737B8C', fontWeight: 600 }} dy={10} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 13, fill: '#737B8C' }} dx={-10} />
                                    <Tooltip
                                        cursor={{ fill: '#F3F4F6', opacity: 0.6 }}
                                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}
                                    />
                                    <Bar dataKey="sleep" name="Sleep (hr)" fill="#408FDD" radius={[4, 4, 0, 0]} maxBarSize={40} />
                                    <Bar dataKey="study" name="Study (hr)" fill="#E97D35" radius={[4, 4, 0, 0]} maxBarSize={40} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                    <div className="lg:col-span-1 bg-white rounded-[16px] p-6 shadow-[0_2px_10px_rgba(0,0,0,0.02)] border border-[#EAE7E1] flex flex-col items-center">
                        <h3 className="text-lg font-bold font-display self-start mb-2">Wellness Radar 🎯</h3>
                        <div className="h-[300px] w-full flex items-center justify-center">
                            <ResponsiveContainer width="100%" height="100%">
                                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                                    <PolarGrid stroke="#EAE7E1" />
                                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#737B8C', fontSize: 12, fontWeight: 600 }} />
                                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                                    <Radar name="Wellness" dataKey="A" stroke="#E97D35" fill="#E97D35" fillOpacity={0.7} />
                                    <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }} />
                                </RadarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>

                {/* Weekly Status Row */}
                <div className="grid grid-cols-2 md:grid-cols-7 gap-3">
                    {weeklyData.map((d, i) => (
                        <div key={i} className="bg-white rounded-[16px] p-4 flex flex-col items-center justify-center border border-[#EAE7E1] shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:bg-[#F3F4F6]/50 transition-colors">
                            <span className="text-3xl mb-2">{getMoodEmoji(d.moodScore)}</span>
                            <span className="text-[14px] font-bold text-[#1D212B] mb-1">{d.day}</span>
                            <span className="text-[12px] text-[#737B8C] font-semibold">{d.sleep ? `${d.sleep}h 😴` : '-'}</span>
                        </div>
                    ))}
                </div>

                {/* Habit Streaks & Today's Log */}
                <div className="space-y-6">
                    <h3 className="text-[20px] font-bold font-display flex items-center gap-2">Habit Streaks 🔥</h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {lifeBalance?.habits?.map((habit) => (
                            <motion.div
                                whileTap={{ scale: 0.98 }}
                                onClick={() => handleHabitClick(habit._id)}
                                key={habit._id}
                                className="bg-white rounded-[16px] p-5 shadow-[0_2px_10px_rgba(0,0,0,0.02)] border border-[#EAE7E1] cursor-pointer hover:bg-[#F3F4F6]/60 transition-all duration-200 group"
                            >
                                <div className="flex justify-between items-center mb-3">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-xl bg-[#FAF8F5] flex items-center justify-center border border-[#EAE7E1]">
                                            {icons[habit.icon] || habit.icon || '✨'}
                                        </div>
                                        <span className="font-bold text-[#1D212B] text-[15px]">{habit.name}</span>
                                    </div>
                                    <span className="text-primary font-bold text-[14px] group-hover:scale-110 transition-transform">{habit.streak} days</span>
                                </div>
                                <div className="w-full bg-[#EAE7E1] rounded-full h-2 mb-2 overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${Math.min((habit.streak / habit.goal) * 100, 100)}%` }}
                                        className="bg-primary h-2 rounded-full"
                                    />
                                </div>
                                <div className="text-[12px] text-[#737B8C] font-semibold">Goal: {habit.goal} days</div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                <div className="space-y-6 pt-4">
                    <h3 className="text-[20px] font-bold font-display">Today's Log</h3>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="bg-white rounded-[16px] p-4 flex flex-col items-center justify-center border border border-[#EAE7E1] relative group overflow-hidden">
                            <div className="flex justify-between w-full px-2 mb-2 relative z-10">
                                <span className="text-2xl">😴</span>
                                <span className="font-bold text-lg font-display text-[#1D212B]">{todayLogs.sleep ? `${todayLogs.sleep}h` : '--'}</span>
                            </div>
                            <span className="text-[13px] text-[#737B8C] font-semibold relative z-10">Sleep</span>
                            {/* Quick Add Overlay */}
                            <div className="absolute inset-0 bg-white/95 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-2 z-20">
                                <form onSubmit={handleLogSleep} className="flex gap-2 w-full">
                                    <input type="number" step="0.5" required
                                        className="w-full bg-[#F3F4F6] rounded-lg px-2 text-sm outline-none border border-transparent focus:border-primary text-center"
                                        placeholder="hrs" value={sleep} onChange={e => setSleep(e.target.value)}
                                    />
                                    <button type="submit" className="bg-primary text-white p-2 rounded-lg hover:bg-opacity-90"><Plus size={16} /></button>
                                </form>
                            </div>
                        </div>

                        <div className="bg-white rounded-[16px] p-4 flex flex-col items-center justify-center border border border-[#EAE7E1] relative group overflow-hidden">
                            <div className="flex justify-between w-full px-2 mb-2 relative z-10">
                                <span className="text-2xl">📖</span>
                                <span className="font-bold text-lg font-display text-[#1D212B]">{todayLogs.study ? `${todayLogs.study}h` : '--'}</span>
                            </div>
                            <span className="text-[13px] text-[#737B8C] font-semibold relative z-10">Study</span>
                            <div className="absolute inset-0 bg-white/95 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-2 z-20">
                                <form onSubmit={handleLogStudy} className="flex gap-2 w-full">
                                    <input type="number" step="0.5" required
                                        className="w-full bg-[#F3F4F6] rounded-lg px-2 text-sm outline-none border border-transparent focus:border-primary text-center"
                                        placeholder="hrs" value={study} onChange={e => setStudy(e.target.value)}
                                    />
                                    <button type="submit" className="bg-primary text-white p-2 rounded-lg hover:bg-opacity-90"><Plus size={16} /></button>
                                </form>
                            </div>
                        </div>

                        <div className="bg-white rounded-[16px] p-4 flex flex-col items-center justify-center border border border-[#EAE7E1] relative group overflow-hidden">
                            <div className="flex justify-between w-full px-2 mb-2 relative z-10">
                                <span className="text-2xl">💪</span>
                                <span className="font-bold text-lg font-display text-[#1D212B]">{todayLogs.workout ? 'Done' : '--'}</span>
                            </div>
                            <span className="text-[13px] text-[#737B8C] font-semibold relative z-10">Workout</span>
                            <div className="absolute inset-0 bg-white/95 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-center p-2 z-20">
                                <form onSubmit={handleLogWorkout} className="flex gap-1 w-full">
                                    <input type="text" required placeholder="Type"
                                        className="w-1/2 bg-[#F3F4F6] rounded-lg px-1 text-xs outline-none focus:border-primary"
                                        value={workout.type} onChange={e => setWorkout({ ...workout, type: e.target.value })} />
                                    <input type="number" required placeholder="min"
                                        className="w-1/3 bg-[#F3F4F6] rounded-lg px-1 text-xs outline-none focus:border-primary"
                                        value={workout.durationMinutes} onChange={e => setWorkout({ ...workout, durationMinutes: e.target.value })} />
                                    <button type="submit" className="bg-primary text-white p-1 rounded-lg hover:bg-opacity-90 flex-1 flex justify-center"><Plus size={14} /></button>
                                </form>
                            </div>
                        </div>

                        <div className="bg-white rounded-[16px] p-4 flex flex-col items-center justify-center border border border-[#EAE7E1] relative group overflow-hidden">
                            <div className="flex justify-between w-full px-2 mb-2 relative z-10">
                                <span className="text-2xl">🙂</span>
                                <span className="font-bold text-lg font-display text-[#1D212B]">{todayLogs.mood ? `${todayLogs.mood}/10` : '--'}</span>
                            </div>
                            <span className="text-[13px] text-[#737B8C] font-semibold relative z-10">Mood</span>
                            <div className="absolute inset-0 bg-white/95 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-2 z-20">
                                <form onSubmit={handleLogMood} className="flex gap-2 w-full">
                                    <input type="number" min="1" max="10" required
                                        className="w-full bg-[#F3F4F6] rounded-lg px-2 text-sm outline-none border border-transparent focus:border-primary text-center"
                                        placeholder="1-10" value={mood.score} onChange={e => setMood({ ...mood, score: e.target.value })}
                                    />
                                    <button type="submit" className="bg-primary text-white p-2 rounded-lg hover:bg-opacity-90"><Plus size={16} /></button>
                                </form>
                            </div>
                        </div>

                    </div>
                </div>

            </div>
        </div>
    );
};

export default LifeBalance;
