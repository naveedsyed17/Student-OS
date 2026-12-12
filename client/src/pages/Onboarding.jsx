import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, Clock, AlignLeft, UserCircle } from 'lucide-react';
import useStore from '../store/useStore';
import Button from '../components/ui/Button';
import toast from 'react-hot-toast';

const Onboarding = () => {
    const { user, updateProfile, fetchUser } = useStore();
    const navigate = useNavigate();
    
    const [formData, setFormData] = useState({
        age: '',
        college: '',
        currentYear: '',
        passoutYear: '',
        extraDetails: ''
    });
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (!user) {
            fetchUser();
        } else if (user.profileCompleted) {
            navigate('/');
        }
    }, [user, navigate, fetchUser]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            await updateProfile({
                ...formData,
                age: Number(formData.age),
                passoutYear: Number(formData.passoutYear)
            });
            toast.success('Profile setup complete!');
            navigate('/');
        } catch {
            toast.error('Failed to update profile details.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-background flex items-center justify-center p-4 relative overflow-hidden font-sans text-gray-900">
            {/* Subtle Gradient Background */}
            <div className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-xl z-10"
            >
                <div className="bg-glassBg backdrop-blur-glass border border-glassBorder rounded-3xl p-8 lg:p-10 shadow-2xl relative overflow-hidden">
                    {/* Decorative Blob */}
                    <div className="absolute -top-32 -right-32 w-64 h-64 bg-primary/20 rounded-full blur-3xl opacity-50" />

                    <div className="text-center mb-8 relative z-10">
                        <div className="w-16 h-16 bg-gradient-to-br from-primary to-blue-600 rounded-2xl mx-auto flex items-center justify-center shadow-glow mb-4 text-white">
                            <UserCircle size={32} />
                        </div>
                        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 tracking-tight">
                            Welcome to Student OS
                        </h1>
                        <p className="text-gray-500 mt-2">Let's get to know you a bit better to personalize your experience.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div className="space-y-1.5">
                                <label className="text-sm font-semibold text-gray-700">Age</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                        <Clock size={18} />
                                    </div>
                                    <input
                                        type="number"
                                        required
                                        min="10"
                                        max="100"
                                        className="w-full pl-10 pr-4 py-2.5 bg-white/50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                        placeholder="e.g. 20"
                                        value={formData.age}
                                        onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-sm font-semibold text-gray-700">Current Year of Study</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                        <Calendar size={18} />
                                    </div>
                                    <select
                                        required
                                        className="w-full pl-10 pr-4 py-2.5 bg-white/50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all appearance-none"
                                        value={formData.currentYear}
                                        onChange={(e) => setFormData({ ...formData, currentYear: e.target.value })}
                                    >
                                        <option value="" disabled>Select Year</option>
                                        <option value="1st Year">1st Year</option>
                                        <option value="2nd Year">2nd Year</option>
                                        <option value="3rd Year">3rd Year</option>
                                        <option value="4th Year">4th Year</option>
                                        <option value="Masters">Masters</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-sm font-semibold text-gray-700">College / University Name</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                    <GraduationCap size={18} />
                                </div>
                                <input
                                    type="text"
                                    required
                                    className="w-full pl-10 pr-4 py-2.5 bg-white/50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                    placeholder="Enter your college name"
                                    value={formData.college}
                                    onChange={(e) => setFormData({ ...formData, college: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-sm font-semibold text-gray-700">Expected Passout Year</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                    <Calendar size={18} />
                                </div>
                                <input
                                    type="number"
                                    required
                                    min="2020"
                                    max="2040"
                                    className="w-full pl-10 pr-4 py-2.5 bg-white/50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                    placeholder="e.g. 2026"
                                    value={formData.passoutYear}
                                    onChange={(e) => setFormData({ ...formData, passoutYear: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-sm font-semibold text-gray-700">Extra Details / Goals (Optional)</label>
                            <div className="relative">
                                <div className="absolute top-3 left-3 flex items-start pointer-events-none text-gray-400">
                                    <AlignLeft size={18} />
                                </div>
                                <textarea
                                    className="w-full pl-10 pr-4 py-2.5 bg-white/50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none h-24"
                                    placeholder="What are you hoping to achieve with Student OS?"
                                    value={formData.extraDetails}
                                    onChange={(e) => setFormData({ ...formData, extraDetails: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="pt-2">
                            <Button type="submit" isLoading={isLoading} className="w-full h-12 text-base font-bold">
                                Complete Setup
                            </Button>
                        </div>
                    </form>
                </div>
            </motion.div>
        </div>
    );
};

export default Onboarding;
