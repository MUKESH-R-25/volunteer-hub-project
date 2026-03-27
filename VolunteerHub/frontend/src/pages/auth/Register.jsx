import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../../api/axiosConfig';
import { UserPlus, User, Mail, Lock, BadgeCheck, MapPin, Hash } from 'lucide-react';

const inputClass = "pl-12 w-full px-4 py-3 border border-white/20 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all bg-slate-800/70 text-white placeholder-slate-400 backdrop-blur-sm focus:bg-slate-800 shadow-sm";
const labelClass = "block text-sm font-bold text-slate-300 mb-2";

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'VOLUNTEER'
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            await api.post('/auth/register', formData);
            navigate('/login', { state: { message: 'Registration successful! Please login.' } });
        } catch (err) {
            const serverMessage = err.response?.data?.message || err.response?.data || err.message;
            setError(typeof serverMessage === 'string' ? serverMessage : 'Registration failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const update = (field) => (e) => {
        setFormData({ ...formData, [field]: e.target.value });
    };

    return (
        <div className="min-h-[85vh] flex items-center justify-center py-10 -mt-6">
            <div className="bg-slate-900/60 backdrop-blur-xl p-8 sm:p-10 rounded-[2rem] shadow-2xl shadow-indigo-500/20 w-full max-w-lg border border-white/10 relative overflow-hidden">

                <div className="absolute -top-10 -left-10 w-40 h-40 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none"></div>
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl pointer-events-none"></div>

                <div className="relative z-10">
                    <div className="text-center mb-8">
                        <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-indigo-500/30">
                            <UserPlus className="w-8 h-8 text-white" />
                        </div>
                        <h2 className="text-3xl font-extrabold text-white tracking-tight">Create Account</h2>
                        <p className="text-slate-400 mt-2 font-medium">Join VolunteerHub today</p>
                    </div>

                    {error && (
                        <div className="bg-red-500/10 backdrop-blur-sm text-red-400 p-4 rounded-xl text-sm mb-6 text-center border border-red-500/20 font-medium">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleRegister} className="space-y-5 text-left">

                        <div>
                            <label className={labelClass}>Full Name</label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <User className="h-5 w-5 text-slate-400 group-focus-within:text-indigo-400 transition-colors" />
                                </div>
                                <input type="text" required className={inputClass} placeholder="John Doe"
                                    value={formData.name} onChange={update('name')} />
                            </div>
                        </div>

                        <div>
                            <label className={labelClass}>Email Address</label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <Mail className="h-5 w-5 text-slate-400 group-focus-within:text-indigo-400 transition-colors" />
                                </div>
                                <input type="email" required className={inputClass} placeholder="you@example.com"
                                    value={formData.email} onChange={update('email')} />
                            </div>
                        </div>

                        <div>
                            <label className={labelClass}>Password</label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <Lock className="h-5 w-5 text-slate-400 group-focus-within:text-indigo-400 transition-colors" />
                                </div>
                                <input type="password" required className={inputClass} placeholder="Min. 6 characters"
                                    value={formData.password} onChange={update('password')} />
                            </div>
                        </div>

                        <div>
                            <label className={labelClass}>I want to register as a:</label>
                            <div className="flex space-x-4">
                                <label className={`flex-1 flex justify-center items-center p-4 border rounded-xl cursor-pointer transition-all duration-300 font-bold ${formData.role === 'VOLUNTEER' ? 'bg-indigo-500/20 border-indigo-500 text-indigo-300' : 'bg-slate-800/50 border-white/10 text-slate-400 hover:bg-slate-800'}`}>
                                    <input type="radio" name="role" value="VOLUNTEER" className="sr-only"
                                        checked={formData.role === 'VOLUNTEER'} onChange={update('role')} />
                                    Volunteer
                                </label>
                                <label className={`flex-1 flex justify-center items-center p-4 border rounded-xl cursor-pointer transition-all duration-300 font-bold ${formData.role === 'ORGANIZER' ? 'bg-indigo-500/20 border-indigo-500 text-indigo-300' : 'bg-slate-800/50 border-white/10 text-slate-400 hover:bg-slate-800'}`}>
                                    <input type="radio" name="role" value="ORGANIZER" className="sr-only"
                                        checked={formData.role === 'ORGANIZER'} onChange={update('role')} />
                                    Organizer
                                </label>
                            </div>
                        </div>


                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3.5 rounded-xl font-bold hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 disabled:opacity-70 flex justify-center items-center mt-2 hover:-translate-y-0.5"
                        >
                            {loading ? 'Creating Account...' : 'Create Account'}
                        </button>
                    </form>

                    <p className="mt-8 text-center text-sm text-slate-400 font-medium">
                        Already have an account?{' '}
                        <Link to="/login" className="font-bold text-indigo-400 hover:text-indigo-300 transition-colors">
                            Sign in
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Register;
