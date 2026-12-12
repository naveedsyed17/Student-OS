import React, { useState } from 'react';
import useStore from '../store/useStore';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { ModuleSkeleton } from '../components/ui/Skeleton';
import api from '../api/axios';
import { Flame, Code, Briefcase, Building, Plus, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

const Placement = () => {
    const { placement, refetchPlacement, isLoading } = useStore();
    const [companyData, setCompanyData] = useState({ name: '', role: '', status: 'Applied', date: new Date().toISOString().split('T')[0] });
    const [isAdding, setIsAdding] = useState(false);

    const handleAddCompany = async (e) => {
        e.preventDefault();
        try {
            await api.post('/placement/company', companyData);
            setCompanyData({ name: '', role: '', status: 'Applied', date: new Date().toISOString().split('T')[0] });
            setIsAdding(false);
            refetchPlacement();
            toast.success(`Tracking application for ${companyData.name}!`);
        } catch (err) {
            console.error(err);
            toast.error('Failed to add application.');
        }
    };

    const handleUpdateCompany = async (id, status) => {
        try {
            await api.put(`/placement/company/${id}`, { status });
            refetchPlacement();
            toast.success(`Status updated to ${status}.`);
        } catch (err) {
            console.error(err);
            toast.error('Failed to update status.');
        }
    };

    const handleDelete = async (type, id) => {
        try {
            await api.delete(`/placement/${type}/${id}`);
            refetchPlacement();
            toast.success(`Application deleted.`);
        } catch (err) {
            console.error(err);
            toast.error(`Failed to delete application.`);
        }
    };

    const handleAddDSA = async () => {
        try {
            await api.put('/placement/dsa');
            refetchPlacement();
            toast.success('+1 DSA problem solved! 🔥');
        } catch (err) {
            console.error(err);
        }
    };

    const handleAddMock = async () => {
        try {
            await api.put('/placement/mock');
            refetchPlacement();
            toast.success('+1 Mock interview completed! 🎯');
        } catch (err) {
            console.error(err);
        }
    };

    const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };

    if (isLoading) {
        return <ModuleSkeleton />;
    }

    const statuses = ['Planning', 'Applied', 'OA Cleared', 'Interview', 'Offered', 'Rejected'];
    const getStatusStyles = (status) => {
        switch (status) {
            case 'Planning': return 'bg-gray-100 text-gray-600';
            case 'Applied': return 'bg-blue-100 text-blue-700';
            case 'OA Cleared': return 'bg-amber-100 text-amber-700';
            case 'Interview': return 'bg-orange-100 text-orange-700';
            case 'Offered': return 'bg-emerald-100 text-emerald-700';
            case 'Rejected': return 'bg-red-100 text-red-700';
            default: return 'bg-gray-100 text-gray-700';
        }
    };

    const getCompanyLogoColor = (index, name) => {
        const colors = ['bg-blue-500', 'bg-red-500', 'bg-orange-500', 'bg-emerald-500', 'bg-purple-500', 'bg-stone-500'];
        const hash = name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
        return colors[hash % colors.length];
    };

    const applications = placement?.companiesPreparing || [];

    return (
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-8 pb-10">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="flex items-center gap-3">
                    <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight font-display">Placement Prep <span className="text-3xl">🚀</span></h1>
                </div>
            </div>
            <p className="text-gray-500 text-lg -mt-6">Track applications, DSA progress, and interview prep.</p>

            {/* Top Insight Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card className="hover:-translate-y-1 transition-transform border border-gray-100 bg-white shadow-sm flex flex-col justify-between p-6">
                    <div className="flex justify-start items-center mb-6 h-6">
                        <span className="text-xs font-bold text-orange-700 bg-orange-100 px-3 py-1 rounded-full flex items-center gap-1.5"><Flame size={12} /> Daily Streak</span>
                    </div>
                    <div>
                        <div className="text-4xl font-black text-gray-900 tracking-tight font-display mb-1 flex items-baseline">
                            {placement?.streak || 0} <span className="text-2xl ml-2">🔥</span>
                        </div>
                        <p className="text-sm text-gray-500 font-medium">days in a row</p>
                    </div>
                </Card>

                <Card className="group hover:-translate-y-1 transition-transform border border-gray-100 bg-white shadow-sm flex flex-col justify-between p-6 relative">
                    <div className="flex justify-start items-center mb-6 h-6">
                        <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full flex items-center gap-1.5"><Code size={12} /> DSA Solved</span>
                    </div>
                    <div>
                        <div className="text-4xl font-black text-gray-900 tracking-tight font-display mb-1 flex items-center justify-between">
                            <span>{placement?.dsaSolved || 0}</span>
                            <button onClick={handleAddDSA} className="w-8 h-8 rounded-full bg-gray-50 text-gray-400 hover:bg-emerald-50 hover:text-emerald-600 flex items-center justify-center transition-colors shadow-sm border border-gray-100 opacity-0 group-hover:opacity-100">
                                <Plus size={16} strokeWidth={3} />
                            </button>
                        </div>
                        <p className="text-sm text-gray-500 font-medium">problems total</p>
                    </div>
                </Card>

                <Card className="group hover:-translate-y-1 transition-transform border border-gray-100 bg-white shadow-sm flex flex-col justify-between p-6 relative">
                    <div className="flex justify-start items-center mb-6 h-6">
                        <span className="text-xs font-bold text-amber-700 bg-amber-100 px-3 py-1 rounded-full flex items-center gap-1.5"><Briefcase size={12} /> Mock Interviews</span>
                    </div>
                    <div>
                        <div className="text-4xl font-black text-gray-900 tracking-tight font-display mb-1 flex items-center justify-between">
                            <span>{placement?.mockInterviews || 0}</span>
                            <button onClick={handleAddMock} className="w-8 h-8 rounded-full bg-gray-50 text-gray-400 hover:bg-amber-50 hover:text-amber-600 flex items-center justify-center transition-colors shadow-sm border border-gray-100 opacity-0 group-hover:opacity-100">
                                <Plus size={16} strokeWidth={3} />
                            </button>
                        </div>
                        <p className="text-sm text-gray-500 font-medium">completed</p>
                    </div>
                </Card>

                <Card className="hover:-translate-y-1 transition-transform border border-gray-100 bg-white shadow-sm flex flex-col justify-between p-6">
                    <div className="flex justify-start items-center mb-6 h-6">
                        <span className="text-xs font-bold text-blue-700 bg-blue-100 px-3 py-1 rounded-full flex items-center gap-1.5"><Building size={12} /> Applications</span>
                    </div>
                    <div>
                        <div className="text-4xl font-black text-gray-900 tracking-tight font-display mb-1">
                            {applications.length || 0}
                        </div>
                        <p className="text-sm text-gray-500 font-medium">companies</p>
                    </div>
                </Card>
            </div>

            {/* Application Tracker List */}
            <Card className="border border-gray-100 bg-white shadow-sm p-6 pt-7 overflow-hidden">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold text-gray-900 font-display">Application Tracker</h3>
                    <Button variant="ghost" size="sm" onClick={() => setIsAdding(!isAdding)} className="text-gray-500 hover:text-gray-900">
                        {isAdding ? 'Cancel' : <><Plus size={16} /> Track New</>}
                    </Button>
                </div>

                <AnimatePresence>
                    {isAdding && (
                        <motion.form
                            initial={{ opacity: 0, height: 0, mb: 0 }}
                            animate={{ opacity: 1, height: 'auto', mb: 24 }}
                            exit={{ opacity: 0, height: 0, mb: 0 }}
                            onSubmit={handleAddCompany}
                            className="flex flex-col sm:flex-row gap-3 overflow-hidden bg-gray-50 p-4 rounded-xl border border-gray-200"
                        >
                            <input
                                required type="text" placeholder="Company Name"
                                className="flex-1 bg-white border border-gray-200 rounded-lg p-2.5 text-gray-900 text-sm outline-none focus:border-blue-500 transition-all"
                                value={companyData.name} onChange={e => setCompanyData({ ...companyData, name: e.target.value })}
                            />
                            <input
                                required type="text" placeholder="Role (e.g. SDE Intern)"
                                className="flex-1 bg-white border border-gray-200 rounded-lg p-2.5 text-gray-900 text-sm outline-none focus:border-blue-500 transition-all"
                                value={companyData.role} onChange={e => setCompanyData({ ...companyData, role: e.target.value })}
                            />
                            <select
                                className="w-full sm:w-40 bg-white border border-gray-200 rounded-lg p-2.5 text-gray-900 text-sm outline-none focus:border-blue-500 transition-all appearance-none cursor-pointer"
                                value={companyData.status} onChange={e => setCompanyData({ ...companyData, status: e.target.value })}
                            >
                                {statuses.map(s => <option key={s} value={s}>{s}</option>)}
                            </select>
                            <Button type="submit" variant="solid" className="w-full sm:w-auto !bg-blue-600 hover:!bg-blue-700 text-white px-6 py-2.5">
                                Save
                            </Button>
                        </motion.form>
                    )}
                </AnimatePresence>

                <div className="space-y-3">
                    <AnimatePresence>
                        {applications.map((app, index) => {
                            const dateStr = app.createdAt ? new Date(app.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : 'Unknown';

                            return (
                                <motion.div
                                    key={app._id}
                                    initial={{ opacity: 0, scale: 0.98 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    className="group bg-gray-50 hover:bg-gray-100 border border-t border-transparent hover:border-gray-200 border-b-gray-100/50 transition-all px-5 py-4 rounded-2xl flex items-center justify-between"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="relative flex items-center justify-center">
                                            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-sm opacity-20 ${getCompanyLogoColor(index, app.name)}`}>
                                            </div>
                                            <div className={`absolute w-4 h-4 rounded-full ${getCompanyLogoColor(index, app.name)} shadow-sm inset-0 m-auto z-10`} />
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-bold text-gray-900">{app.name}</h4>
                                            <p className="text-xs text-gray-500 mt-0.5">{app.role}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-6">
                                        <span className="text-xs text-gray-400 font-medium hidden sm:inline-block">{dateStr}</span>
                                        <select
                                            className={`text-[11px] font-bold px-3 py-1.5 rounded-full outline-none cursor-pointer appearance-none text-center min-w-[100px] ${getStatusStyles(app.status)}`}
                                            value={app.status}
                                            onChange={(e) => handleUpdateCompany(app._id, e.target.value)}
                                        >
                                            {statuses.map(s => <option key={s} value={s} className="bg-white text-gray-900">{s}</option>)}
                                        </select>
                                        <button onClick={() => handleDelete('company', app._id)} className="text-gray-400 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100 -ml-2">
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>

                    {applications.length === 0 && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-12 text-center text-gray-400">
                            <Building size={48} className="mx-auto mb-4 opacity-20" />
                            <p className="text-lg font-medium text-gray-500">No applications tracked yet.</p>
                        </motion.div>
                    )}
                </div>
            </Card>

        </motion.div>
    );
};

export default Placement;
