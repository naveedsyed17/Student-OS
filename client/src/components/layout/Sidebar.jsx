import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Wallet, GraduationCap, Briefcase, HeartPulse, LogOut, X } from 'lucide-react';


const SidebarLink = ({ to, icon: Icon, label, onClick }) => (
    <NavLink
        to={to}
        onClick={onClick}
        className={({ isActive }) =>
            `flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 group relative overflow-hidden ${isActive
                ? 'bg-orange-50 text-orange-600 font-bold shadow-sm ring-1 ring-orange-100'
                : 'text-gray-500 hover:bg-gray-100/50 hover:text-gray-900 font-medium'
            }`
        }
    >
        <Icon size={20} className="group-hover:scale-110 transition-transform" />
        <span>{label}</span>
    </NavLink>
);

const Sidebar = ({ isOpen, setClosed }) => {


    const navLinks = [
        { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
        { to: '/finance', icon: Wallet, label: 'Finance' },
        { to: '/academic', icon: GraduationCap, label: 'Academic' },
        { to: '/placement', icon: Briefcase, label: 'Placement' },
        { to: '/life', icon: HeartPulse, label: 'Life Balance' },
    ];

    return (
        <aside className={`fixed inset-y-0 left-0 z-40 w-72 bg-[#FAF8F5]/90 backdrop-blur-2xl border-r border-white/60 flex flex-col transition-all duration-300 transform shadow-[8px_0_30px_-4px_rgba(0,0,0,0.05)] ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
            <div className="p-6 flex items-center justify-between border-b border-gray-200/50">
                <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center shadow-sm">
                        <span className="text-white text-lg leading-none font-bold">✦</span>
                    </div>
                    <h1 className="text-2xl font-black tracking-tight text-gray-900 font-display">Nexus</h1>
                </div>
                <button
                    onClick={setClosed}
                    className="p-2 text-gray-400 hover:text-gray-700 hover:bg-black/5 rounded-xl transition-colors lg:hidden"
                >
                    <X size={20} />
                </button>
            </div>

            <nav className="flex-1 py-6 px-4 space-y-2 overflow-y-auto custom-scrollbar">
                {navLinks.map((link) => (
                    <SidebarLink
                        key={link.to}
                        {...link}
                        onClick={setClosed}
                    />
                ))}
            </nav>

            <div className="p-4 border-t border-gray-200/50 mt-auto">
                <div className="flex items-center space-x-3 px-4 py-3 bg-gray-50/50 rounded-xl">
                    <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-semibold">
                        S
                    </div>
                    <div className="flex flex-col">
                        <span className="text-sm font-medium text-gray-900">Student</span>
                        <span className="text-xs text-gray-500">student@nexus.app</span>
                    </div>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
