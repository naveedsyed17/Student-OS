/* eslint-disable react-hooks/set-state-in-effect */
import React, { useState, useEffect } from 'react';
import useStore from '../store/useStore';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import ChartWrapper from '../components/ui/ChartWrapper';
import { ModuleSkeleton } from '../components/ui/Skeleton';
import api from '../api/axios';
import { Plus, Trash2, ArrowUpRight, ArrowDownRight, Wallet, Target } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import CountUp from 'react-countup';

const Finance = () => {
    const { finance, refetchFinance, isLoading } = useStore();
    const [activeTab, setActiveTab] = useState('income');
    const [formData, setFormData] = useState({ source: '', category: '', amount: '', description: '' });
    const [goalsData, setGoalsData] = useState({ monthlyBudget: 0, savingsGoal: 0 });

    useEffect(() => {
        if (finance) {
            setGoalsData({
                monthlyBudget: finance.monthlyBudget || 0,
                savingsGoal: finance.savingsGoal || 0,
            });
        }
    }, [finance]);

    const handleGoalUpdate = async (e) => {
        e.preventDefault();
        try {
            await api.put('/finance/goals', goalsData);
            refetchFinance();
            toast.success('Financial goals updated!');
        } catch (err) {
            console.error(err);
            toast.error('Failed to update goals.');
        }
    };

    const handleAddTransaction = async (e) => {
        e.preventDefault();
        try {
            if (activeTab === 'income') {
                await api.post('/finance/income', { source: formData.source, amount: Number(formData.amount) });
                toast.success('Income added successfully!');
            } else {
                await api.post('/finance/expense', {
                    category: formData.category,
                    amount: Number(formData.amount),
                    description: formData.description
                });
                toast.success('Expense added successfully!');
            }
            setFormData({ source: '', category: '', amount: '', description: '' });
            refetchFinance();
        } catch (err) {
            console.error(err);
            toast.error('Failed to add transaction.');
        }
    };

    const handleDelete = async (type, id) => {
        try {
            await api.delete(`/finance/${type}/${id}`);
            refetchFinance();
            toast.success('Transaction deleted.');
        } catch (err) {
            console.error(err);
            toast.error('Failed to delete transaction.');
        }
    };

    const totalIncome = finance?.income?.reduce((acc, curr) => acc + curr.amount, 0) || 0;
    const totalExpense = finance?.expenses?.reduce((acc, curr) => acc + curr.amount, 0) || 0;
    const balance = totalIncome - totalExpense;
    const savingsProgress = finance?.savingsGoal > 0 ? Math.min((balance / finance.savingsGoal) * 100, 100) : 0;
    const budgetUsed = finance?.monthlyBudget > 0 ? Math.min((totalExpense / finance.monthlyBudget) * 100, 100) : 0;

    // Pie Chart Data mapping
    const expenseByCategory = finance?.expenses?.reduce((acc, curr) => {
        acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
        return acc;
    }, {});
    const pieData = Object.keys(expenseByCategory || {}).map(key => ({
        name: key,
        value: expenseByCategory[key]
    }));

    // Minimal Glass Colors for Light Theme Mode
    const COLORS = ['#F59E0B', '#3B82F6', '#10B981', '#6366F1', '#EC4899'];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
    };

    if (isLoading) {
        return <ModuleSkeleton />;
    }

    return (
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight font-display">Financial Overview</h1>
                    <p className="text-gray-500 mt-1">Manage your budgets, savings, and expenses</p>
                </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="hover:-translate-y-1 transition-transform border border-gray-100 bg-white shadow-sm">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-blue-50 rounded-lg text-blue-600"><Wallet size={20} /></div>
                        <p className="text-sm font-medium text-gray-500">Total Balance</p>
                    </div>
                    <p className="text-3xl font-bold text-gray-900 tracking-tight">
                        ₹<CountUp end={balance} duration={2} separator="," />
                    </p>
                </Card>
                <Card className="hover:-translate-y-1 transition-transform border border-gray-100 bg-white shadow-sm">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-emerald-50 rounded-lg text-emerald-600"><ArrowUpRight size={20} /></div>
                        <p className="text-sm font-medium text-gray-500">Total Income</p>
                    </div>
                    <p className="text-3xl font-bold text-gray-900 tracking-tight">
                        ₹<CountUp end={totalIncome} duration={2} separator="," />
                    </p>
                </Card>
                <Card className="hover:-translate-y-1 transition-transform border border-gray-100 bg-white shadow-sm">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-red-50 rounded-lg text-red-600"><ArrowDownRight size={20} /></div>
                        <p className="text-sm font-medium text-gray-500">Total Expenses</p>
                    </div>
                    <p className="text-3xl font-bold text-gray-900 tracking-tight">
                        ₹<CountUp end={totalExpense} duration={2} separator="," />
                    </p>
                </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column: Input Forms */}
                <div className="lg:col-span-1 space-y-6">
                    {/* Goal Tracking */}
                    <Card className="border border-gray-100 bg-white shadow-sm">
                        <div className="flex items-center gap-2 mb-6">
                            <Target size={20} className="text-primary" />
                            <h3 className="text-lg font-bold text-gray-900 font-display">Financial Goals</h3>
                        </div>

                        <form onSubmit={handleGoalUpdate} className="space-y-4">
                            <div>
                                <label className="text-sm font-medium text-gray-700 mb-1 block">Monthly Budget</label>
                                <input
                                    type="number"
                                    className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-gray-900 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                    value={goalsData.monthlyBudget}
                                    onChange={(e) => setGoalsData({ ...goalsData, monthlyBudget: Number(e.target.value) })}
                                />
                            </div>
                            <div>
                                <label className="text-sm font-medium text-gray-700 mb-1 block">Savings Target</label>
                                <input
                                    type="number"
                                    className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-gray-900 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                    value={goalsData.savingsGoal}
                                    onChange={(e) => setGoalsData({ ...goalsData, savingsGoal: Number(e.target.value) })}
                                />
                            </div>
                            <Button type="submit" className="w-full">Update Goals</Button>
                        </form>

                        <div className="mt-8 space-y-5">
                            <div>
                                <div className="flex justify-between text-sm mb-2">
                                    <span className="text-gray-600 font-medium">Budget Used</span>
                                    <span className="text-blue-600 font-bold">{budgetUsed.toFixed(0)}%</span>
                                </div>
                                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${budgetUsed}%` }}
                                        transition={{ duration: 1, ease: 'easeOut' }}
                                        className="h-full bg-blue-500 rounded-full"
                                    />
                                </div>
                            </div>
                            <div>
                                <div className="flex justify-between text-sm mb-2">
                                    <span className="text-gray-600 font-medium">Savings Progress</span>
                                    <span className="text-emerald-600 font-bold">{savingsProgress.toFixed(0)}%</span>
                                </div>
                                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${savingsProgress}%` }}
                                        transition={{ duration: 1, ease: 'easeOut' }}
                                        className="h-full bg-emerald-500 rounded-full"
                                    />
                                </div>
                            </div>
                        </div>
                    </Card>

                    {/* Transaction Entry */}
                    <Card className="border border-gray-100 bg-white shadow-sm">
                        <h3 className="text-lg font-bold text-gray-900 font-display mb-4">New Transaction</h3>
                        <div className="flex bg-gray-100 p-1 rounded-xl mb-6">
                            <button
                                className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-colors ${activeTab === 'income' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                                onClick={() => setActiveTab('income')}
                            >
                                Income
                            </button>
                            <button
                                className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-colors ${activeTab === 'expense' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                                onClick={() => setActiveTab('expense')}
                            >
                                Expense
                            </button>
                        </div>

                        <form onSubmit={handleAddTransaction} className="space-y-4">
                            {activeTab === 'income' ? (
                                <input
                                    type="text"
                                    required placeholder="Source (e.g. Salary, Scholarship)"
                                    className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-gray-900 text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all placeholder:text-gray-400"
                                    value={formData.source} onChange={(e) => setFormData({ ...formData, source: e.target.value })}
                                />
                            ) : (
                                <>
                                    <input
                                        type="text"
                                        required placeholder="Category (e.g. Food, Rent, Books)"
                                        className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-gray-900 text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all placeholder:text-gray-400"
                                        value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                    />
                                    <input
                                        type="text"
                                        placeholder="Description (Optional)"
                                        className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-gray-900 text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all placeholder:text-gray-400"
                                        value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    />
                                </>
                            )}
                            <input
                                type="number"
                                required placeholder="Amount (₹)"
                                className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-gray-900 text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all placeholder:text-gray-400"
                                value={formData.amount} onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                            />
                            <Button type="submit" variant="solid" className="w-full mt-2">
                                <Plus size={16} /> Add {activeTab === 'income' ? 'Income' : 'Expense'}
                            </Button>
                        </form>
                    </Card>
                </div>

                {/* Right Column: Charts and Logs */}
                <div className="lg:col-span-2 space-y-6">
                    <ChartWrapper title="Expense Distribution">
                        {pieData.length > 0 ? (
                            <ResponsiveContainer width="100%" height={300}>
                                <PieChart>
                                    <Pie
                                        data={pieData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={80}
                                        outerRadius={110}
                                        paddingAngle={3}
                                        dataKey="value"
                                        nameKey="name"
                                        stroke="none"
                                    >
                                        {pieData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip
                                        contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.95)', border: '1px solid rgba(0,0,0,0.05)', borderRadius: '12px', backdropFilter: 'blur(10px)', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                                        itemStyle={{ color: '#111827', fontWeight: '600' }}
                                        formatter={(value) => `₹${value}`}
                                    />
                                    <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ fontSize: '13px', paddingTop: '20px', color: '#4B5563' }} />
                                </PieChart>
                            </ResponsiveContainer>
                        ) : (
                            <div className="h-full min-h-[300px] flex flex-col items-center justify-center text-gray-400">
                                <Wallet size={48} className="mb-4 opacity-20" />
                                <p>No expense data to visualize yet.</p>
                            </div>
                        )}
                    </ChartWrapper>

                    <Card className="border border-gray-100 bg-white shadow-sm">
                        <h3 className="text-lg font-bold text-gray-900 font-display mb-4">Recent Transactions</h3>
                        <div className="space-y-2 max-h-[350px] overflow-y-auto custom-scrollbar pr-2">
                            <AnimatePresence>
                                {finance?.expenses?.map((item) => (
                                    <motion.div
                                        key={`expense-${item._id}`}
                                        initial={{ opacity: 0, height: 0, y: -10 }}
                                        animate={{ opacity: 1, height: 'auto', y: 0 }}
                                        exit={{ opacity: 0, height: 0, scale: 0.95 }}
                                        transition={{ duration: 0.2 }}
                                        className="group flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100 hover:bg-gray-100 hover:border-gray-200 transition-all overflow-hidden"
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-lg bg-red-50 text-red-500 flex items-center justify-center">
                                                <ArrowDownRight size={20} />
                                            </div>
                                            <div>
                                                <p className="font-bold text-gray-900">{item.category}</p>
                                                <p className="text-xs text-gray-500 flex gap-2 font-medium">
                                                    <span>{new Date(item.date).toLocaleDateString()}</span>
                                                    {item.description && <span>• {item.description}</span>}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-6">
                                            <span className="text-red-600 font-bold">-₹{item.amount}</span>
                                            <button onClick={() => handleDelete('expense', item._id)} className="text-gray-400 opacity-0 group-hover:opacity-100 hover:text-red-500 transition-all"><Trash2 size={16} /></button>
                                        </div>
                                    </motion.div>
                                ))}
                                {finance?.income?.map((item) => (
                                    <motion.div
                                        key={`income-${item._id}`}
                                        initial={{ opacity: 0, height: 0, y: -10 }}
                                        animate={{ opacity: 1, height: 'auto', y: 0 }}
                                        exit={{ opacity: 0, height: 0, scale: 0.95 }}
                                        transition={{ duration: 0.2 }}
                                        className="group flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100 hover:bg-gray-100 hover:border-gray-200 transition-all overflow-hidden"
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-500 flex items-center justify-center">
                                                <ArrowUpRight size={20} />
                                            </div>
                                            <div>
                                                <p className="font-bold text-gray-900">{item.source}</p>
                                                <p className="text-xs text-gray-500 font-medium">{new Date(item.date).toLocaleDateString()}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-6">
                                            <span className="text-emerald-600 font-bold">+₹{item.amount}</span>
                                            <button onClick={() => handleDelete('income', item._id)} className="text-gray-400 opacity-0 group-hover:opacity-100 hover:text-red-500 transition-all"><Trash2 size={16} /></button>
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                            {(finance?.expenses?.length === 0 && finance?.income?.length === 0) && (
                                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-12 text-center text-gray-400">
                                    <p className="font-medium text-gray-500">No transactions found.</p>
                                    <p className="text-sm mt-1">Add income or expenses to see them here.</p>
                                </motion.div>
                            )}
                        </div>
                    </Card>
                </div>
            </div>
        </motion.div>
    );
};

export default Finance;
