import React, { useState } from 'react';
import useStore from '../store/useStore';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { ModuleSkeleton } from '../components/ui/Skeleton';
import api from '../api/axios';
import { Plus, Check, Clock, Trash2, BookOpen, GraduationCap, Calendar, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

const Academic = () => {
    const { academic, refetchAcademic, isLoading } = useStore();
    const [assignmentData, setAssignmentData] = useState({ title: '', subject: '', dueDate: '' });
    const [isAdding, setIsAdding] = useState(false);
    const [subjectData, setSubjectData] = useState({ name: '', presents: '', absents: '', color: 'bg-blue-500' });
    const [isAddingSubject, setIsAddingSubject] = useState(false);

    // Handlers
    const handleAddAssignment = async (e) => {
        e.preventDefault();
        try {
            await api.post('/academic/assignment', assignmentData);
            setAssignmentData({ title: '', subject: '', dueDate: '' });
            setIsAdding(false);
            refetchAcademic();
            toast.success('Assignment added successfully!');
        } catch (err) {
            console.error(err);
            toast.error('Failed to add assignment.');
        }
    };

    const handleAddSubject = async (e) => {
        e.preventDefault();
        try {
            const payload = {
                name: subjectData.name,
                attendedClasses: Number(subjectData.presents) || 0,
                totalClasses: (Number(subjectData.presents) || 0) + (Number(subjectData.absents) || 0),
                color: subjectData.color
            };
            await api.post('/academic/subject', payload);
            setSubjectData({ name: '', presents: '', absents: '', color: 'bg-blue-500' });
            setIsAddingSubject(false);
            refetchAcademic();
            toast.success('Subject added successfully!');
        } catch (err) {
            console.error(err);
            toast.error('Failed to add subject.');
        }
    };

    const handleUpdateAttendance = async (id, attendedClasses, totalClasses) => {
        try {
            await api.put(`/academic/subject/${id}`, { attendedClasses, totalClasses });
            refetchAcademic();
        } catch (err) {
            console.error(err);
            toast.error('Failed to update attendance.');
        }
    };

    const handleToggleAssignment = async (id) => {
        try {
            await api.put(`/academic/assignment/${id}`);
            refetchAcademic();
            toast.success('Assignment status updated.');
        } catch (err) {
            console.error(err);
            toast.error('Failed to update assignment.');
        }
    };

    const handleDelete = async (type, id) => {
        try {
            await api.delete(`/academic/${type}/${id}`);
            refetchAcademic();
            toast.success(`Task deleted.`);
        } catch (err) {
            console.error(err);
            toast.error(`Failed to delete.`);
        }
    };

    // Animation Variants
    const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };

    if (isLoading) {
        return <ModuleSkeleton />;
    }

    const subjectsList = academic?.subjects || [];
    const totalAttended = subjectsList.reduce((sum, s) => sum + s.attendedClasses, 0);
    const totalClasses = subjectsList.reduce((sum, s) => sum + s.totalClasses, 0);
    const avgAttendance = totalClasses > 0 ? Math.round((totalAttended / totalClasses) * 100) : 0;
    const totalSubjects = subjectsList.length;

    const pendingAssignments = academic?.assignments?.filter(a => !a.isCompleted)?.length || 0;

    return (
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-8 pb-10">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="flex items-center gap-3">
                    <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight font-display">Academics <span className="text-3xl">📚</span></h1>
                </div>
            </div>
            <p className="text-gray-500 text-lg -mt-6">Stay on top of your classes and assignments.</p>

            {/* Top Insight Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="hover:-translate-y-1 transition-transform border border-gray-100 bg-white shadow-sm flex flex-col justify-between p-6">
                    <div className="flex justify-between items-start mb-4">
                        <span className="text-xs font-bold text-blue-700 bg-blue-100 px-3 py-1 rounded-full flex items-center gap-1.5"><BookOpen size={12} /> Avg Attendance</span>
                        <span className="text-xl">📊</span>
                    </div>
                    <div>
                        <div className="text-4xl font-black text-gray-900 tracking-tight font-display mb-1">
                            {avgAttendance}%
                        </div>
                    </div>
                </Card>

                <Card className="hover:-translate-y-1 transition-transform border border-gray-100 bg-white shadow-sm flex flex-col justify-between p-6">
                    <div className="flex justify-between items-start mb-4">
                        <span className="text-xs font-bold text-amber-700 bg-amber-100 px-3 py-1 rounded-full flex items-center gap-1.5"><Clock size={12} /> Pending</span>
                        <span className="text-xl">⏰</span>
                    </div>
                    <div>
                        <div className="text-4xl font-black text-gray-900 tracking-tight font-display mb-1">
                            {pendingAssignments}
                        </div>
                        <p className="text-sm text-gray-500 font-medium">assignments due</p>
                    </div>
                </Card>

                <Card className="hover:-translate-y-1 transition-transform border border-gray-100 bg-white shadow-sm flex flex-col justify-between p-6">
                    <div className="flex justify-between items-start mb-4">
                        <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full flex items-center gap-1.5"><Check size={12} /> Subjects</span>
                        <span className="text-xl">✅</span>
                    </div>
                    <div>
                        <div className="text-4xl font-black text-gray-900 tracking-tight font-display mb-1">
                            {totalSubjects}
                        </div>
                        <p className="text-sm text-gray-500 font-medium">this semester</p>
                    </div>
                </Card>
            </div>

            {/* Main Content Area */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">

                {/* Left: Attendance Tracker */}
                <Card className="lg:col-span-2 border border-gray-100 bg-white shadow-sm p-6 pt-7">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-xl font-bold text-gray-900 font-display">Attendance Tracker</h3>
                        <Button variant="ghost" size="sm" onClick={() => setIsAddingSubject(!isAddingSubject)} className="text-gray-500 hover:text-gray-900">
                            {isAddingSubject ? 'Cancel' : <><Plus size={16} /> Add Class</>}
                        </Button>
                    </div>

                    <AnimatePresence>
                        {isAddingSubject && (
                            <motion.form
                                initial={{ opacity: 0, height: 0, mb: 0 }}
                                animate={{ opacity: 1, height: 'auto', mb: 24 }}
                                exit={{ opacity: 0, height: 0, mb: 0 }}
                                onSubmit={handleAddSubject}
                                className="flex flex-col gap-3 overflow-hidden bg-gray-50 p-4 rounded-xl border border-gray-200"
                            >
                                <input
                                    required type="text" placeholder="Subject Name"
                                    className="bg-white border border-gray-200 rounded-lg p-2.5 text-gray-900 text-sm outline-none focus:border-blue-500 transition-all"
                                    value={subjectData.name} onChange={e => setSubjectData({ ...subjectData, name: e.target.value })}
                                />
                                <div className="flex gap-3">
                                    <input
                                        required type="number" placeholder="Presents" min="0"
                                        className="flex-1 bg-white border border-gray-200 rounded-lg p-2.5 text-gray-900 text-sm outline-none focus:border-blue-500 transition-all w-1/3"
                                        value={subjectData.presents} onChange={e => setSubjectData({ ...subjectData, presents: e.target.value })}
                                    />
                                    <input
                                        required type="number" placeholder="Absents" min="0"
                                        className="flex-1 bg-white border border-gray-200 rounded-lg p-2.5 text-gray-900 text-sm outline-none focus:border-blue-500 transition-all w-1/3"
                                        value={subjectData.absents} onChange={e => setSubjectData({ ...subjectData, absents: e.target.value })}
                                    />
                                    <select
                                        className="flex-1 bg-white border border-gray-200 rounded-lg p-2.5 text-gray-900 text-sm outline-none focus:border-blue-500 transition-all appearance-none cursor-pointer w-1/3"
                                        value={subjectData.color} onChange={e => setSubjectData({ ...subjectData, color: e.target.value })}
                                    >
                                        <option value="bg-blue-500">Blue</option>
                                        <option value="bg-emerald-500">Green</option>
                                        <option value="bg-red-500">Red</option>
                                        <option value="bg-amber-500">Amber</option>
                                        <option value="bg-purple-500">Purple</option>
                                        <option value="bg-orange-500">Orange</option>
                                    </select>
                                </div>
                                <Button type="submit" variant="solid" className="w-full !bg-blue-600 hover:!bg-blue-700 text-white py-2.5">
                                    Save Subject
                                </Button>
                            </motion.form>
                        )}
                    </AnimatePresence>

                    <div className="space-y-6">
                        {subjectsList.map((item, idx) => {
                            const percent = item.totalClasses > 0 ? Math.round((item.attendedClasses / item.totalClasses) * 100) : 0;
                            return (
                                <div key={item._id} className="space-y-2 group">
                                    <div className="flex justify-between items-center">
                                        <div className="flex items-center gap-2">
                                            {/* Mock Icons based on index */}
                                            <div className={`w-5 h-5 rounded flex items-center justify-center text-[10px]`}>
                                                {idx % 5 === 0 ? '🌳' : idx % 5 === 1 ? '⚙️' : idx % 5 === 2 ? '🗄️' : idx % 5 === 3 ? '🌐' : '📐'}
                                            </div>
                                            <span className="text-sm font-semibold text-gray-900">{item.name}</span>
                                            <button onClick={() => handleDelete('subject', item._id)} className="text-gray-400 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100 ml-2">
                                                <Trash2 size={14} />
                                            </button>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <div className="hidden group-hover:flex items-center gap-1 bg-gray-100 rounded text-xs px-1">
                                                <button onClick={() => handleUpdateAttendance(item._id, item.attendedClasses + 1, item.totalClasses + 1)} className="px-1.5 py-0.5 hover:bg-white rounded text-emerald-600 font-bold" title="Attended">➕</button>
                                                <button onClick={() => handleUpdateAttendance(item._id, item.attendedClasses, item.totalClasses + 1)} className="px-1.5 py-0.5 hover:bg-white rounded text-red-500 font-bold" title="Missed">➖</button>
                                            </div>
                                            <span className={`text-xs font-bold ${percent >= 80 ? 'text-emerald-500' : percent >= 70 ? 'text-amber-500' : 'text-red-500'}`}>
                                                {percent}% <span className="font-medium">({item.attendedClasses}/{item.totalClasses})</span>
                                            </span>
                                        </div>
                                    </div>
                                    <div className="h-2.5 w-full bg-gray-100 rounded-full overflow-hidden flex">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${percent}%` }}
                                            transition={{ duration: 1, delay: idx * 0.1 }}
                                            className={`h-full ${item.color} rounded-full`}
                                        />
                                    </div>
                                </div>
                            );
                        })}

                        {subjectsList.length === 0 && (
                            <p className="text-sm text-gray-500 text-center py-4">No subjects added yet. Add a class to track attendance.</p>
                        )}
                    </div>
                </Card>

                {/* Right: Assignments List */}
                <Card className="lg:col-span-3 border border-gray-100 bg-white shadow-sm p-6 pt-7 overflow-hidden flex flex-col">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-xl font-bold text-gray-900 font-display">Assignments</h3>
                        <Button variant="ghost" size="sm" onClick={() => setIsAdding(!isAdding)} className="text-gray-500 hover:text-gray-900">
                            {isAdding ? 'Cancel' : <><Plus size={16} /> Add Task</>}
                        </Button>
                    </div>

                    <AnimatePresence>
                        {isAdding && (
                            <motion.form
                                initial={{ opacity: 0, height: 0, mb: 0 }}
                                animate={{ opacity: 1, height: 'auto', mb: 24 }}
                                exit={{ opacity: 0, height: 0, mb: 0 }}
                                onSubmit={handleAddAssignment}
                                className="flex gap-3 overflow-hidden bg-gray-50 p-3 rounded-xl border border-gray-200"
                            >
                                <input
                                    required type="text" placeholder="Title"
                                    className="flex-1 bg-white border border-gray-200 rounded-lg p-2 text-gray-900 text-sm outline-none focus:border-blue-500 transition-all"
                                    value={assignmentData.title} onChange={e => setAssignmentData({ ...assignmentData, title: e.target.value })}
                                />
                                <input
                                    required type="text" placeholder="Subject"
                                    className="w-1/4 bg-white border border-gray-200 rounded-lg p-2 text-gray-900 text-sm outline-none focus:border-blue-500 transition-all"
                                    value={assignmentData.subject} onChange={e => setAssignmentData({ ...assignmentData, subject: e.target.value })}
                                />
                                <input
                                    required type="date"
                                    className="w-1/4 bg-white border border-gray-200 rounded-lg p-2 text-gray-900 text-sm outline-none focus:border-blue-500 transition-all"
                                    value={assignmentData.dueDate} onChange={e => setAssignmentData({ ...assignmentData, dueDate: e.target.value })}
                                />
                                <Button type="submit" variant="solid" className="!bg-blue-600 hover:!bg-blue-700 text-white px-4">
                                    Save
                                </Button>
                            </motion.form>
                        )}
                    </AnimatePresence>

                    <div className="space-y-3 flex-1 overflow-y-auto pr-2 custom-scrollbar">
                        <AnimatePresence>
                            {academic?.assignments?.sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate)).map(task => {
                                const daysLeft = Math.ceil((new Date(task.dueDate) - new Date()) / (1000 * 60 * 60 * 24));

                                let statusText = `${daysLeft} days`;
                                let statusColor = 'text-gray-500';
                                let IconToUse = Clock;

                                if (task.isCompleted) {
                                    statusText = 'Submitted';
                                    statusColor = 'text-emerald-500 font-semibold';
                                    IconToUse = Check;
                                } else if (daysLeft < 0) {
                                    statusText = 'Overdue';
                                    statusColor = 'text-red-500 font-semibold';
                                    IconToUse = AlertCircle;
                                } else if (daysLeft <= 2) {
                                    statusText = `${daysLeft} day${daysLeft === 1 ? '' : 's'}`;
                                    statusColor = 'text-red-500 font-semibold';
                                }

                                return (
                                    <motion.div
                                        key={task._id}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        className="group bg-gray-50 hover:bg-gray-100 border border-transparent hover:border-gray-200 transition-all p-4 rounded-xl flex items-center justify-between"
                                    >
                                        <div className="flex items-center gap-4">
                                            <button
                                                onClick={() => handleToggleAssignment(task._id)}
                                                className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${task.isCompleted ? 'bg-emerald-100 text-emerald-600' : 'bg-white border border-gray-200 text-gray-400 hover:text-gray-600'}`}
                                            >
                                                <IconToUse size={16} />
                                            </button>
                                            <div>
                                                <h4 className={`text-sm font-bold ${task.isCompleted ? 'text-gray-500 line-through' : 'text-gray-900'}`}>{task.title}</h4>
                                                <p className="text-xs text-gray-500 mt-0.5">{task.subject}</p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-4">
                                            <div className={`text-xs ${statusColor} min-w-[50px] text-right`}>
                                                {statusText}
                                            </div>
                                            <button
                                                onClick={() => handleToggleAssignment(task._id)}
                                                className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors ${task.isCompleted ? 'bg-gray-100 text-gray-500 hover:bg-gray-200' : 'bg-blue-50 text-blue-600 hover:bg-blue-100 border border-blue-200/50'}`}
                                            >
                                                {task.isCompleted ? 'Undo' : 'Mark as Done'}
                                            </button>
                                            <button onClick={() => handleDelete('assignment', task._id)} className="text-gray-400 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100">
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </AnimatePresence>

                        {(!academic?.assignments || academic.assignments.length === 0) && (
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-12 text-center text-gray-400">
                                <GraduationCap size={32} className="mx-auto mb-3 opacity-20" />
                                <p className="text-sm font-medium text-gray-500">No assignments due right now.</p>
                            </motion.div>
                        )}
                    </div>
                </Card>
            </div>
        </motion.div>
    );
};

export default Academic;
