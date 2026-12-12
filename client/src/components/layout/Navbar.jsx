/* eslint-disable react-hooks/set-state-in-effect */
import React, { useState, useRef, useEffect } from 'react';
import { Menu, Bell, User, Key, LogOut, CheckCircle, Info } from 'lucide-react';
import useStore from '../../store/useStore';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const Navbar = ({ onMenuClick }) => {
    const { user, scores, logout } = useStore();
    const navigate = useNavigate();

    const [showProfile, setShowProfile] = useState(false);
    const [showNotif, setShowNotif] = useState(false);
    
    const [notifications, setNotifications] = useState([]);

    // Initialize notifications once user is loaded
    useEffect(() => {
        if (user?.name && notifications.length === 0) {
            setNotifications([
                {
                    id: 1,
                    type: 'info',
                    title: `Welcome back, ${user.name}!`,
                    message: "Don't forget to track your attendance and sleep for today.",
                    time: 'Just now'
                },
                {
                    id: 2,
                    type: 'success',
                    title: 'Life Score Updated',
                    message: `Great job keeping your overall score at ${scores?.overall || 0}/100.`,
                    time: '2 hours ago'
                }
            ]);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [user, scores]);

    const handleClearNotifications = () => {
        setNotifications([]);
    };

    const profileRef = useRef(null);
    const notifRef = useRef(null);

    // Close dropdowns when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (profileRef.current && !profileRef.current.contains(event.target)) setShowProfile(false);
            if (notifRef.current && !notifRef.current.contains(event.target)) setShowNotif(false);
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleLogout = () => {
        logout();
        navigate('/login');
        toast.success('Logged out successfully');
    };

    return (
        <header className="h-20 w-full flex items-center justify-between px-6 lg:px-8 bg-glassBg backdrop-blur-glass border-b border-glassBorder z-30">
            <div className="flex items-center gap-4">
                <button
                    onClick={onMenuClick}
                    className="flex items-center justify-center h-9 w-9 rounded-xl text-gray-400 hover:text-gray-900 hover:bg-white/10 transition-colors"
                >
                    <Menu size={20} />
                </button>
                <div className="hidden lg:flex items-center gap-2">
                    <span className="text-sm text-gray-400">Welcome back,</span>
                    <span className="text-sm font-semibold text-white">{user?.name}</span>
                </div>
            </div>

            <div className="flex items-center gap-4">
                {/* Life Score Badge */}
                <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-primary/10 border border-primary/20 rounded-full">
                    <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                    <span className="text-xs font-semibold text-primary tracking-wide">
                        LIFESCORE {scores?.overall || 0}
                    </span>
                </div>

                {/* Notifications Dropdown */}
                <div className="relative" ref={notifRef}>
                    <button 
                        onClick={() => { setShowNotif(!showNotif); setShowProfile(false); }}
                        className="p-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 transition-colors relative"
                    >
                        <Bell size={20} />
                        {notifications.length > 0 && (
                            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full animate-pulse" />
                        )}
                    </button>

                    {showNotif && (
                        <div className="absolute top-full right-0 mt-2 w-80 bg-white shadow-xl rounded-2xl border border-gray-100 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2">
                            <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                                <h3 className="font-bold text-gray-900">Notifications</h3>
                                {notifications.length > 0 && (
                                    <button onClick={handleClearNotifications} className="text-xs text-blue-600 font-medium hover:underline">Mark all as read</button>
                                )}
                            </div>
                            <div className="max-h-80 overflow-y-auto">
                                {notifications.length > 0 ? notifications.map((notif) => (
                                    <div key={notif.id} className="p-4 hover:bg-gray-50 transition-colors border-b border-gray-50 flex gap-3">
                                        <div className={`mt-1 w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${notif.type === 'info' ? 'bg-blue-100 text-blue-600' : 'bg-emerald-100 text-emerald-600'}`}>
                                            {notif.type === 'info' ? <Info size={16} /> : <CheckCircle size={16} />}
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-900 font-medium">{notif.title}</p>
                                            <p className="text-xs text-gray-500 mt-0.5">{notif.message}</p>
                                            <span className="text-[10px] text-gray-400 mt-2 block">{notif.time}</span>
                                        </div>
                                    </div>
                                )) : (
                                    <div className="p-6 text-center text-gray-500 text-sm">No new notifications</div>
                                )}
                            </div>
                        </div>
                    )}
                </div>

                {/* Profile Dropdown */}
                <div className="relative" ref={profileRef}>
                    <div 
                        onClick={() => { setShowProfile(!showProfile); setShowNotif(false); }}
                        className="h-8 w-8 rounded-full bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center text-sm font-bold shadow-glow cursor-pointer border-2 border-transparent hover:border-white/20 transition-all text-white"
                    >
                        {user?.name?.charAt(0) || 'U'}
                    </div>

                    {showProfile && (
                        <div className="absolute top-full right-0 mt-2 w-64 bg-white shadow-xl rounded-2xl border border-gray-100 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2">
                            <div className="p-5 border-b border-gray-100 bg-gray-50/50">
                                <p className="font-bold text-gray-900 text-lg">{user?.name}</p>
                                <p className="text-sm text-gray-500">{user?.email}</p>
                                <div className="mt-3 inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold border border-primary/20">
                                    Life Score {scores?.overall || 0}
                                </div>
                            </div>
                            <div className="p-2 flex flex-col gap-1">
                                <button onClick={() => { setShowProfile(false); navigate('/profile'); }} className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-xl transition-colors text-left w-full font-medium">
                                    <User size={16} className="text-gray-400" /> Full Details
                                </button>
                                <div className="h-px bg-gray-100 my-1"></div>
                                <button onClick={handleLogout} className="flex items-center gap-3 px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-xl transition-colors text-left w-full font-bold">
                                    <LogOut size={16} /> Logout
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>

        </header>
    );
};

export default Navbar;
