import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../../api/axiosConfig';
import { useAuth } from '../../contexts/AuthContext';
import { LogIn, Mail, Lock, ShieldCheck, UserCheck, Users } from 'lucide-react';

const Login = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        role: 'VOLUNTEER'
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { login } = useAuth();

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const response = await api.post('/auth/login', formData);
            login(response.data.token, {
                id: response.data.id,
                name: response.data.name,
                email: response.data.email,
                roles: response.data.roles,
                redirectUrl: response.data.redirectUrl
            });
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to login. Please check your credentials.');
        } finally {
            setLoading(false);
        }
    };

    const update = (field) => (e) => {
        setFormData({ ...formData, [field]: e.target.value });
    };

    const selectRole = (role) => {
        setFormData({ ...formData, role });
    };

    return (
        <div className="min-h-[85vh] flex items-center justify-center py-10">
            <div className="bg-slate-900/60 backdrop-blur-xl p-8 sm:p-12 rounded-[2.5rem] shadow-2xl shadow-indigo-500/20 w-full max-w-lg border border-white/10 relative overflow-hidden">

                {/* Background Decoration */}
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none"></div>
                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl pointer-events-none"></div>

                <div className="relative z-10">
                    <div className="text-center mb-10">
                        <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-indigo-500/30">
                            <LogIn className="w-8 h-8 text-white" />
                        </div>
                        <h2 className="text-3xl font-black text-white tracking-tight uppercase">Access Portal</h2>
                        <p className="text-slate-400 mt-2 font-medium">Select your role and authenticate to continue</p>
                    </div>

                    {error && (
                        <div className="bg-red-500/10 backdrop-blur-sm text-red-400 p-4 rounded-xl text-sm mb-8 text-center border border-red-500/20 font-bold balance-text animate-in slide-in-from-top-2">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleLogin} className="space-y-8">
                        {/* Role Selection */}
                        <div className="space-y-4">
                            <label className="block text-xs font-black text-slate-500 uppercase tracking-widest text-center">Identity Type</label>
                            <div className="grid grid-cols-3 gap-3">
                                {[
                                    { id: 'VOLUNTEER', label: 'Volunteer', icon: Users },
                                    { id: 'ORGANIZER', label: 'Organizer', icon: UserCheck },
                                    { id: 'ADMIN', label: 'Admin', icon: ShieldCheck }
                                ].map((role) => (
                                    <button
                                        key={role.id}
                                        type="button"
                                        onClick={() => selectRole(role.id)}
                                        className={`flex flex-col items-center justify-center p-4 rounded-2xl border transition-all duration-300 ${formData.role === role.id
                                                ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-600/30 scale-105'
                                                : 'bg-slate-800/40 border-white/5 text-slate-400 hover:bg-slate-800/60'
                                            }`}
                                    >
                                        <role.icon className={`w-6 h-6 mb-2 ${formData.role === role.id ? 'text-white' : 'text-slate-500'}`} />
                                        <span className="text-[10px] font-black uppercase tracking-tighter">{role.label}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-5">
                            <div>
                                <label className="block text-sm font-black text-slate-300 mb-2 ml-1">Email Address</label>
                                <div className="relative group">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <Mail className="h-5 w-5 text-slate-400 group-focus-within:text-indigo-400 transition-colors" />
                                    </div>
                                    <input
                                        type="email"
                                        required
                                        className="pl-12 w-full px-4 py-4 border border-white/10 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all bg-slate-800/50 text-white placeholder-slate-500 backdrop-blur-sm"
                                        placeholder="admin@volunteerhub.com"
                                        value={formData.email}
                                        onChange={update('email')}
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-black text-slate-300 mb-2 ml-1">Password</label>
                                <div className="relative group">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <Lock className="h-5 w-5 text-slate-400 group-focus-within:text-indigo-400 transition-colors" />
                                    </div>
                                    <input
                                        type="password"
                                        required
                                        className="pl-12 w-full px-4 py-4 border border-white/10 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all bg-slate-800/50 text-white placeholder-slate-500 backdrop-blur-sm"
                                        placeholder="••••••••"
                                        value={formData.password}
                                        onChange={update('password')}
                                    />
                                </div>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-indigo-600 text-white py-4.5 rounded-2xl font-black text-lg hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-600/30 hover:shadow-indigo-600/50 disabled:opacity-70 flex justify-center items-center group overflow-hidden relative"
                        >
                            <span className="relative z-10 flex items-center gap-2">
                                {loading ? 'Validating Registry...' : 'Authorize Session'}
                                {!loading && <LogIn className="w-5 h-5 group-hover:translate-x-1 transition-transform" />}
                            </span>
                        </button>
                    </form>

                    <p className="mt-10 text-center text-sm text-slate-500 font-bold uppercase tracking-tight">
                        New to the hub?{' '}
                        <Link to="/register" className="text-indigo-400 hover:text-indigo-300 transition-colors ml-1 underline decoration-2 underline-offset-4">
                            Establish Identity
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;
