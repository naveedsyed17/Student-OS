import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import useStore from '../store/useStore';
import GlassCard from '../components/ui/GlassCard';
import Button from '../components/ui/Button';
import { Eye, EyeOff } from 'lucide-react';

const Login = () => {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [showPassword, setShowPassword] = useState(false);
    const { login, isLoading, error } = useStore();
    const navigate = useNavigate();

    // Clear any leftover errors when the login page mounts
    useEffect(() => {
        useStore.setState({ error: null });
    }, []);

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await login(formData);
            navigate('/');
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="min-h-screen bg-background flex flex-col justify-center items-center p-4">
            <div className="absolute top-10 left-10 w-64 h-64 bg-orange-400/10 rounded-full blur-[100px]" />
            <div className="absolute bottom-10 right-10 w-64 h-64 bg-blue-400/10 rounded-full blur-[100px]" />

            <div className="w-full max-w-md z-10 relative">
                <div className="text-center mb-10 flex flex-col items-center">
                    <div className="w-16 h-16 rounded-full border border-gray-200 mb-4 bg-white flex items-center justify-center shadow-sm">
                        <img src="/logo.png" alt="NEXUS Logo" className="w-10 h-10 object-contain" />
                    </div>
                    <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 mb-2 font-display">NEXUS</h1>
                    <p className="text-gray-500">Welcome back to your workspace</p>
                </div>

                <GlassCard>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {error && (
                            <div className="p-3 bg-red-500/10 border border-red-500/50 rounded-lg text-red-400 text-sm text-center">
                                {error}
                            </div>
                        )}

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">Email Address</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleInputChange}
                                required
                                className="w-full p-3 bg-white/50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-gray-400"
                                placeholder="you@university.edu"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">Password</label>
                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    value={formData.password}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full p-3 bg-white/50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all pr-10 placeholder:text-gray-400"
                                    placeholder="••••••••"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 transition-colors"
                                >
                                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                </button>
                            </div>
                        </div>

                        <Button
                            type="submit"
                            disabled={isLoading}
                            isLoading={isLoading}
                            className="w-full py-3"
                        >
                            INITIALIZE SESSION
                        </Button>
                    </form>

                    <div className="mt-6 text-center">
                        <p className="text-gray-500 text-sm">
                            Don't have an account?{' '}
                            <Link to="/register" className="text-primary hover:text-orange-600 font-medium transition-colors">
                                Initialize one
                            </Link>
                        </p>
                    </div>
                </GlassCard>
            </div>
        </div>
    );
};

export default Login;
