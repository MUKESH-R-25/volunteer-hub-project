import { useState, useEffect } from 'react';
import api from '../../api/axiosConfig';
import { ShieldCheck, UserCheck, UserX, Users, Clock, CheckCircle, XCircle, RefreshCw, FileText, Eye, Info } from 'lucide-react';

const glassCard = "bg-slate-800/50 border border-white/10 rounded-2xl backdrop-blur-md";
const btnApprove = "flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-lg text-xs font-bold hover:bg-emerald-500/30 transition-all";
const btnReject = "flex items-center gap-1.5 px-3 py-1.5 bg-red-500/20 text-red-400 border border-red-500/30 rounded-lg text-xs font-bold hover:bg-red-500/30 transition-all";

const AdminDashboard = () => {
    const [pendingOrganizers, setPendingOrganizers] = useState([]);
    const [pendingEvents, setPendingEvents] = useState([]);
    const [allUsers, setAllUsers] = useState([]);
    const [stats, setStats] = useState({});
    const [activeTab, setActiveTab] = useState('stats');
    const [loading, setLoading] = useState(true);
    const [actionMsg, setActionMsg] = useState('');

    const fetchData = async () => {
        setLoading(true);
        try {
            const [pendingOrgRes, pendingEvRes, usersRes, statsRes] = await Promise.all([
                api.get('/admin/organizers/pending'),
                api.get('/admin/events/pending'),
                api.get('/admin/users'),
                api.get('/admin/statistics')
            ]);
            setPendingOrganizers(pendingOrgRes.data);
            setPendingEvents(pendingEvRes.data);
            setAllUsers(usersRes.data);
            setStats(statsRes.data);
        } catch (err) {
            console.error('Admin fetch failed:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchData(); }, []);

    const handleApproveOrganizer = async (id) => {
        try {
            await api.put(`/admin/organizer/${id}/approve`);
            setActionMsg('✅ Organizer approved!');
            fetchData();
        } catch { setActionMsg('Failed to approve organizer.'); }
        setTimeout(() => setActionMsg(''), 3000);
    };

    const handleRejectOrganizer = async (id) => {
        try {
            await api.put(`/admin/organizer/${id}/reject`);
            setActionMsg('❌ Organizer rejected.');
            fetchData();
        } catch { setActionMsg('Failed to reject organizer.'); }
        setTimeout(() => setActionMsg(''), 3000);
    };

    const handleApproveEvent = async (id) => {
        try {
            await api.put(`/admin/events/${id}/approve`);
            setActionMsg('✅ Event approved & published!');
            fetchData();
        } catch { setActionMsg('Failed to approve event.'); }
        setTimeout(() => setActionMsg(''), 3000);
    };

    const handleRejectEvent = async (id) => {
        try {
            await api.put(`/admin/events/${id}/reject`);
            setActionMsg('❌ Event rejected.');
            fetchData();
        } catch { setActionMsg('Failed to reject event.'); }
        setTimeout(() => setActionMsg(''), 3000);
    };

    const statusBadge = (status) => {
        const map = {
            ACTIVE: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
            PENDING: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
            REJECTED: 'bg-red-500/20 text-red-400 border-red-500/30',
        };
        return `text-[10px] font-black tracking-widest px-2.5 py-1 rounded-md border ${map[status] || 'bg-slate-500/20 text-slate-400 border-slate-500/30'}`;
    };

    const roleBadge = (role) => {
        const map = {
            ADMIN: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
            ORGANIZER: 'bg-indigo-500/20 text-indigo-400 border-indigo-500/30',
            VOLUNTEER: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
        };
        return `text-[10px] font-black tracking-widest px-2.5 py-1 rounded-md border ${map[role] || 'bg-slate-500/20 text-slate-400'}`;
    };

    return (
        <div className="max-w-7xl mx-auto px-4 py-8 space-y-10">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/30">
                        <ShieldCheck className="w-8 h-8 text-white" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-black text-white tracking-tight leading-none uppercase">Admin Center</h1>
                        <p className="text-slate-400 text-sm mt-1 font-medium">System Monitoring & Oversight</p>
                    </div>
                </div>
                <button onClick={fetchData} className="flex items-center gap-2 px-5 py-3 bg-slate-900/60 border border-white/10 rounded-2xl text-slate-300 font-bold hover:bg-slate-800 transition-all hover:-translate-y-0.5 shadow-xl">
                    <RefreshCw className="w-4 h-4" /> Refresh
                </button>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: 'Total Members', value: stats.totalUsers || 0, icon: Users, color: 'text-indigo-400', bg: 'bg-indigo-400/10' },
                    { label: 'Total Events', value: stats.totalEvents || 0, icon: FileText, color: 'text-purple-400', bg: 'bg-purple-400/10' },
                    { label: 'Active Organizers', value: stats.activeOrganizers || 0, icon: UserCheck, color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
                    { label: 'Pending Requests', value: stats.pendingOrganizers || 0, icon: Clock, color: 'text-amber-400', bg: 'bg-amber-400/10' },
                ].map((stat, i) => (
                    <div key={i} className={`${glassCard} p-6 flex items-center gap-5 group hover:bg-slate-800/70 transition-all`}>
                        <div className={`w-14 h-14 ${stat.bg} rounded-2xl flex items-center justify-center border border-white/5`}>
                            <stat.icon className={`w-7 h-7 ${stat.color}`} />
                        </div>
                        <div>
                            <div className="text-3xl font-black text-white">{stat.value}</div>
                            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Action Message */}
            {actionMsg && (
                <div className="px-6 py-4 bg-indigo-600/20 text-indigo-200 border border-indigo-500/30 rounded-2xl text-sm font-bold animate-in fade-in slide-in-from-top-2">
                    {actionMsg}
                </div>
            )}

            {/* Tabs */}
            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                {[
                    { id: 'stats', label: 'Overview', icon: ShieldCheck },
                    { id: 'pendingOrg', label: `Organizers (${pendingOrganizers.length})`, icon: UserCheck },
                    { id: 'pendingEv', label: `Events (${pendingEvents.length})`, icon: FileText },
                    { id: 'users', label: 'Directory', icon: Users },
                ].map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex-none flex items-center gap-2.5 px-6 py-3.5 rounded-2xl text-sm font-black transition-all ${activeTab === tab.id
                            ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                            : 'bg-slate-900/40 border border-white/10 text-slate-400 hover:bg-slate-800'
                            }`}
                    >
                        <tab.icon className="w-4 h-4" />
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Tab Panels */}
            {loading ? (
                <div className="text-center py-20 flex flex-col items-center">
                    <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
                    <p className="mt-4 text-slate-400 font-bold uppercase tracking-widest text-xs">Accessing System Data...</p>
                </div>
            ) : (
                <div className="animate-in fade-in duration-500">
                    {activeTab === 'stats' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className={`${glassCard} p-8`}>
                                <h3 className="text-xl font-black text-white mb-6 uppercase tracking-tight">System Health</h3>
                                <div className="space-y-6">
                                    <div className="flex justify-between items-center pb-4 border-b border-white/5">
                                        <div className="text-slate-400 font-medium">Server Status</div>
                                        <div className="flex items-center gap-2 font-black text-emerald-400">
                                            <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div> Operational
                                        </div>
                                    </div>
                                    <div className="flex justify-between items-center pb-4 border-b border-white/5">
                                        <div className="text-slate-400 font-medium">Database Load</div>
                                        <div className="font-black text-white">LOW</div>
                                    </div>
                                    <p className="text-xs text-slate-500 italic mt-4">Automated maintenance scheduled for Sunday at 02:00 UTC.</p>
                                </div>
                            </div>
                            <div className="bg-gradient-to-br from-indigo-600/20 to-purple-600/20 backdrop-blur-xl p-8 rounded-[2rem] border border-white/10 flex flex-col justify-center text-center">
                                <Info className="w-12 h-12 text-indigo-400 mx-auto mb-4" />
                                <h3 className="text-2xl font-black text-white">System Administration</h3>
                                <p className="text-slate-400 mt-4 leading-relaxed">
                                    Manage organizers and oversee the VolunteerHub ecosystem from this central hub.
                                </p>
                            </div>
                        </div>
                    )}

                    {activeTab === 'pendingOrg' && (
                        <div className="space-y-4">
                            {pendingOrganizers.length === 0 ? (
                                <div className={`${glassCard} p-16 text-center`}>
                                    <div className="w-16 h-16 bg-emerald-400/10 rounded-full flex items-center justify-center mx-auto mb-6">
                                        <CheckCircle className="w-8 h-8 text-emerald-400" />
                                    </div>
                                    <h3 className="text-xl font-bold text-white">No Pending Organizers</h3>
                                    <p className="text-slate-400 mt-2">All organizer registration requests have been processed.</p>
                                </div>
                            ) : (
                                pendingOrganizers.map(org => (
                                    <div key={org.id} className={`${glassCard} p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 hover:bg-slate-800/70 transition-all`}>
                                        <div className="flex items-center gap-5">
                                            <div className="w-14 h-14 bg-indigo-500/10 rounded-2xl flex items-center justify-center font-black text-indigo-400 text-xl border border-indigo-500/20">
                                                {org.name.charAt(0)}
                                            </div>
                                            <div>
                                                <div className="font-black text-white text-xl tracking-tight leading-none">{org.name}</div>
                                                <div className="text-indigo-400 text-sm font-bold mt-1.5">{org.email}</div>
                                            </div>
                                        </div>
                                        <div className="flex gap-3 w-full md:w-auto">
                                            <button onClick={() => handleApproveOrganizer(org.id)} className="flex-1 md:flex-none bg-emerald-500 text-white px-6 py-3 rounded-xl font-black text-sm hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-500/20">
                                                Approve
                                            </button>
                                            <button onClick={() => handleRejectOrganizer(org.id)} className="flex-1 md:flex-none bg-rose-500/10 text-rose-400 border border-rose-500/30 px-6 py-3 rounded-xl font-black text-sm hover:bg-rose-500 hover:text-white transition-all">
                                                Reject
                                            </button>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    )}

                    {activeTab === 'pendingEv' && (
                        <div className="space-y-4">
                            {pendingEvents.length === 0 ? (
                                <div className={`${glassCard} p-16 text-center`}>
                                    <div className="w-16 h-16 bg-emerald-400/10 rounded-full flex items-center justify-center mx-auto mb-6">
                                        <CheckCircle className="w-8 h-8 text-emerald-400" />
                                    </div>
                                    <h3 className="text-xl font-bold text-white">No Pending Events</h3>
                                    <p className="text-slate-400 mt-2">All organizer event requests have been reviewed.</p>
                                </div>
                            ) : (
                                pendingEvents.map(ev => (
                                    <div key={ev.id} className={`${glassCard} p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 hover:bg-slate-800/70 transition-all`}>
                                        <div className="flex items-center gap-5">
                                            <div className="w-14 h-14 bg-purple-500/10 rounded-2xl flex items-center justify-center text-purple-400 border border-purple-500/20">
                                                <FileText className="w-7 h-7" />
                                            </div>
                                            <div>
                                                <div className="font-black text-white text-xl tracking-tight leading-none">{ev.title}</div>
                                                <div className="text-indigo-400 text-sm font-bold mt-1.5 flex items-center gap-2">
                                                    Organizer: {ev.organizerName} • {ev.category}
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex gap-3 w-full md:w-auto">
                                            <button onClick={() => handleApproveEvent(ev.id)} className="flex-1 md:flex-none bg-indigo-500 text-white px-6 py-3 rounded-xl font-black text-sm hover:bg-indigo-600 transition-all shadow-lg shadow-indigo-500/20">
                                                Approve
                                            </button>
                                            <button onClick={() => handleRejectEvent(ev.id)} className="flex-1 md:flex-none bg-rose-500/10 text-rose-400 border border-rose-500/30 px-6 py-3 rounded-xl font-black text-sm hover:bg-rose-500 hover:text-white transition-all">
                                                Reject
                                            </button>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    )}

                    {activeTab === 'users' && (
                        <div className={`${glassCard} overflow-hidden shadow-2xl`}>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead>
                                        <tr className="bg-slate-900/50 border-b border-white/10">
                                            <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest">Name & Access</th>
                                            <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest">Role</th>
                                            <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest">System Status</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-white/5">
                                        {allUsers.map(user => (
                                            <tr key={user.id} className="hover:bg-white/5 transition-colors">
                                                <td className="px-8 py-6">
                                                    <div className="font-bold text-white text-lg">{user.name}</div>
                                                    <div className="text-slate-500 text-sm font-medium">{user.email}</div>
                                                </td>
                                                <td className="px-8 py-6"><span className={roleBadge(user.role)}>{user.role}</span></td>
                                                <td className="px-8 py-6"><span className={statusBadge(user.status)}>{user.status}</span></td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
