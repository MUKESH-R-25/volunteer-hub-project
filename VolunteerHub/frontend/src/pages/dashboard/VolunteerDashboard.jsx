import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axiosConfig';
import { useAuth } from '../../contexts/AuthContext';
import { Calendar, Award, Clock, ArrowRight, CheckCircle, AlertCircle } from 'lucide-react';

const VolunteerDashboard = () => {
    const { user } = useAuth();
    const [participations, setParticipations] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [partRes] = await Promise.all([
                    api.get('/participations/my-participations')
                ]);
                setParticipations(partRes.data);
            } catch (err) {
                console.error("Failed to fetch dashboard data", err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) return <div className="flex justify-center items-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-b-4 border-indigo-600"></div></div>;

    const stats = [
        { label: 'Events Joined', value: participations.length, icon: Calendar, color: 'text-blue-400', bg: 'bg-blue-500/10' },
        { label: 'Points Earned', value: participations.length * 10, icon: Award, color: 'text-amber-400', bg: 'bg-amber-500/10' },
        { label: 'Hours Contributed', value: participations.reduce((acc, p) => acc + (p.hoursContributed || 0), 0), icon: Clock, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
    ];

    return (
        <div className="space-y-8 py-4">
            {/* Header */}
            <div className="bg-slate-900/40 backdrop-blur-xl p-8 rounded-[2rem] border border-white/10 shadow-2xl relative overflow-hidden group">
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-indigo-500/20 rounded-full blur-3xl group-hover:bg-purple-500/20 transition-colors duration-1000"></div>
                <div className="relative z-10 flex flex-col sm:flex-row items-center gap-6">
                    <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/30">
                        <span className="text-3xl font-black text-white">{user.name.charAt(0)}</span>
                    </div>
                    <div className="text-center sm:text-left">
                        <h1 className="text-3xl font-extrabold text-white tracking-tight">Hello, {user.name}!</h1>
                        <p className="text-slate-300 mt-1 font-medium italic opacity-80">"Be the change you wish to see in the world."</p>
                    </div>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {stats.map((stat, i) => (
                    <div key={i} className="bg-slate-900/60 backdrop-blur-xl p-6 rounded-3xl border border-white/10 shadow-xl flex items-center gap-5 hover:bg-slate-900/80 transition-all">
                        <div className={`w-14 h-14 ${stat.bg} rounded-2xl flex items-center justify-center`}>
                            <stat.icon className={`w-7 h-7 ${stat.color}`} />
                        </div>
                        <div>
                            <div className="text-2xl font-black text-white">{stat.value}</div>
                            <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">{stat.label}</div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Content Split */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                {/* Recent Activities */}
                <div className="lg:col-span-3 space-y-6">
                    <div className="flex items-center justify-between px-2">
                        <h2 className="text-2xl font-extrabold text-white">Your Events</h2>
                        <Link to="/profile" className="text-indigo-400 hover:text-white text-sm font-bold flex items-center gap-1 group">
                            View All <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>

                    {participations.length === 0 ? (
                        <div className="bg-slate-900/30 backdrop-blur-md p-12 rounded-[2rem] border border-white/5 text-center">
                            <p className="text-slate-400 font-medium">You haven't joined any events yet.</p>
                            <Link to="/discover" className="text-indigo-400 font-bold mt-4 inline-block hover:underline">Find an event now</Link>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {participations.slice(0, 3).map(p => (
                                <div key={p.id} className="bg-slate-900/60 backdrop-blur-xl p-6 rounded-3xl border border-white/10 flex items-center justify-between hover:bg-slate-900/80 transition-all group">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 bg-indigo-500/10 rounded-xl flex items-center justify-center border border-indigo-500/20 group-hover:bg-indigo-500/20 transition-colors">
                                            <Calendar className="w-6 h-6 text-indigo-400" />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-white text-lg">{p.eventTitle}</h4>
                                            <div className="flex items-center gap-2 mt-1">
                                                <span className={`text-[10px] font-black uppercase tracking-tighter px-2 py-0.5 rounded-lg ${p.status === 'APPROVED' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'
                                                    }`}>
                                                    {p.status}
                                                </span>
                                                {p.attended && (
                                                    <span className="text-[10px] font-black uppercase tracking-tighter px-2 py-0.5 rounded-lg bg-blue-500/20 text-blue-400">
                                                        ATTENDED
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                    <Link to={`/events/${p.eventId}`} className="p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-colors">
                                        <ArrowRight className="w-5 h-5 text-slate-400" />
                                    </Link>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Explorer Call-to-action */}
                <div className="lg:col-span-2">
                    <div className="bg-gradient-to-br from-indigo-600 to-purple-700 p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden h-full flex flex-col justify-between">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl -mr-10 -mt-10"></div>
                        <div>
                            <h3 className="text-3xl font-black text-white leading-tight">Ready to make an impact?</h3>
                            <p className="text-indigo-100 mt-4 font-medium opacity-90 leading-relaxed text-lg">
                                Browse dozens of upcoming volunteer opportunities near you and start contributing today!
                            </p>
                        </div>
                        <Link to="/discover" className="mt-10 bg-white text-indigo-700 py-4 rounded-2xl font-black text-center shadow-xl hover:scale-[1.02] active:scale-95 transition-all text-lg tracking-tight">
                            Explore New Events
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VolunteerDashboard;
