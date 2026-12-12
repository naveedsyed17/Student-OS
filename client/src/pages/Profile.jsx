import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Lock, GraduationCap, Calendar, Clock, AlignLeft, UserCircle, Save } from 'lucide-react';
import useStore from '../store/useStore';
import Button from '../components/ui/Button';
import toast from 'react-hot-toast';

const Profile = () => {
    const { user, updateProfile, scores } = useStore();
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        password: '',
        age: user?.age || '',
        college: user?.college || '',
        currentYear: user?.currentYear || '',
        passoutYear: user?.passoutYear || '',
        extraDetails: user?.extraDetails || ''
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            await updateProfile({
                ...formData,
                age: formData.age ? Number(formData.age) : undefined,
                passoutYear: formData.passoutYear ? Number(formData.passoutYear) : undefined
            });
            toast.success('Profile updated successfully!');
            // Clear password field after successful update
            setFormData(prev => ({ ...prev, password: '' }));
        } catch {
            toast.error('Failed to update profile.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="space-y-6 max-w-4xl mx-auto pb-10">
            <header>
                <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Your Profile</h1>
                <p className="text-gray-500 mt-1">Manage your personal information and student details.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Profile Overview Card */}
                <div className="md:col-span-1 space-y-6">
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-white/70 backdrop-blur-md rounded-3xl p-6 border border-gray-100 shadow-xl shadow-gray-200/40 text-center"
                    >
                        <div className="w-24 h-24 bg-gradient-to-br from-primary to-blue-600 rounded-full mx-auto flex items-center justify-center shadow-glow mb-4 text-white text-3xl font-bold">
                            {user?.name?.charAt(0) || 'U'}
                        </div>
                        <h2 className="text-xl font-bold text-gray-900">{user?.name}</h2>
                        <p className="text-gray-500 text-sm">{user?.email}</p>
                        
                        <div className="mt-6 pt-6 border-t border-gray-100">
                            <div className="text-sm text-gray-500 mb-1">Global Life Score</div>
                            <div className="text-4xl font-black text-primary drop-shadow-sm">{scores?.overall || 0}</div>
                        </div>
                    </motion.div>
                </div>

                {/* Edit Form */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="md:col-span-2 bg-white/70 backdrop-blur-md rounded-3xl border border-gray-100 shadow-xl shadow-gray-200/40 overflow-hidden"
                >
                    <div className="p-6 border-b border-gray-100 bg-gray-50/50">
                        <h3 className="font-bold text-gray-900 flex items-center gap-2">
                            <UserCircle className="text-primary" size={20} />
                            Account Details
                        </h3>
                    </div>
                    
                    <form onSubmit={handleSubmit} className="p-6 space-y-5">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            {/* Basic Info */}
                            <div className="space-y-1.5">
                                <label className="text-sm font-semibold text-gray-700">Full Name</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                        <User size={18} />
                                    </div>
                                    <input
                                        type="text"
                                        required
                                        className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-sm font-semibold text-gray-700">Email Address</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                        <Mail size={18} />
                                    </div>
                                    <input
                                        type="email"
                                        required
                                        className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Education Details */}
                        <div className="pt-4 border-t border-gray-100">
                            <h4 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wider">Educational Profile</h4>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div className="space-y-1.5 sm:col-span-2">
                                    <label className="text-sm font-semibold text-gray-700">College / University Name</label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                            <GraduationCap size={18} />
                                        </div>
                                        <input
                                            type="text"
                                            className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                            value={formData.college}
                                            onChange={(e) => setFormData({ ...formData, college: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-sm font-semibold text-gray-700">Current Year</label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                            <Calendar size={18} />
                                        </div>
                                        <select
                                            className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all appearance-none"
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

                                <div className="space-y-1.5">
                                    <label className="text-sm font-semibold text-gray-700">Passout Year</label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                            <Calendar size={18} />
                                        </div>
                                        <input
                                            type="number"
                                            min="2020"
                                            max="2040"
                                            className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                            value={formData.passoutYear}
                                            onChange={(e) => setFormData({ ...formData, passoutYear: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-sm font-semibold text-gray-700">Age</label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                            <Clock size={18} />
                                        </div>
                                        <input
                                            type="number"
                                            min="10"
                                            max="100"
                                            className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                            value={formData.age}
                                            onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Extra Details */}
                        <div className="pt-4 border-t border-gray-100">
                            <h4 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wider">Additional Context</h4>
                            <div className="space-y-1.5">
                                <label className="text-sm font-semibold text-gray-700">Extra Details / Goals</label>
                                <div className="relative">
                                    <div className="absolute top-3 left-3 flex items-start pointer-events-none text-gray-400">
                                        <AlignLeft size={18} />
                                    </div>
                                    <textarea
                                        className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none h-24"
                                        placeholder="Any specific goals or details..."
                                        value={formData.extraDetails}
                                        onChange={(e) => setFormData({ ...formData, extraDetails: e.target.value })}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Security */}
                        <div className="pt-4 border-t border-gray-100">
                            <h4 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wider">Security</h4>
                            <div className="space-y-1.5">
                                <label className="text-sm font-semibold text-gray-700">New Password <span className="text-gray-400 font-normal">(Leave blank to keep current)</span></label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                        <Lock size={18} />
                                    </div>
                                    <input
                                        type="password"
                                        className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                        value={formData.password}
                                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="pt-6 flex justify-end">
                            <Button type="submit" isLoading={isLoading} className="w-full sm:w-auto px-8 h-11 flex items-center justify-center gap-2 font-bold text-sm">
                                <Save size={18} />
                                Save Profile
                            </Button>
                        </div>
                    </form>
                </motion.div>
            </div>
        </div>
    );
};

export default Profile;
