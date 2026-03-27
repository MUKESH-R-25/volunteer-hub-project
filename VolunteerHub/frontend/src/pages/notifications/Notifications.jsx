import { useState, useEffect } from 'react';
import api from '../../api/axiosConfig';
import { Bell, CheckCheck, BellOff } from 'lucide-react';

const glassCard = "bg-slate-800/50 border border-white/10 rounded-2xl backdrop-blur-md";

const Notifications = () => {
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchNotifications = async () => {
        setLoading(true);
        try {
            const res = await api.get('/notifications');
            setNotifications(res.data);
        } catch (err) {
            console.error('Failed to fetch notifications', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchNotifications(); }, []);

    const markRead = async (id) => {
        try {
            await api.patch(`/notifications/${id}/read`);
            setNotifications(ns => ns.map(n => n.id === id ? { ...n, isRead: true } : n));
        } catch { }
    };

    const markAllRead = async () => {
        try {
            await api.patch('/notifications/read-all');
            setNotifications(ns => ns.map(n => ({ ...n, isRead: true })));
        } catch { }
    };

    const unreadCount = notifications.filter(n => !n.isRead).length;

    return (
        <div className="max-w-3xl mx-auto px-4 py-8">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/30">
                        <Bell className="w-6 h-6 text-white" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-extrabold text-white">Notifications</h1>
                        <p className="text-slate-400 text-sm">
                            {unreadCount > 0 ? `${unreadCount} unread` : 'All caught up!'}
                        </p>
                    </div>
                </div>
                {unreadCount > 0 && (
                    <button
                        onClick={markAllRead}
                        className="flex items-center gap-2 px-4 py-2 bg-indigo-500/20 border border-indigo-500/30 rounded-xl text-indigo-300 text-sm font-bold hover:bg-indigo-500/30 transition-all"
                    >
                        <CheckCheck className="w-4 h-4" /> Mark all read
                    </button>
                )}
            </div>

            {loading ? (
                <div className="text-center text-slate-400 py-16">Loading...</div>
            ) : notifications.length === 0 ? (
                <div className={`${glassCard} p-16 text-center`}>
                    <BellOff className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                    <p className="text-slate-400 font-medium">No notifications yet</p>
                    <p className="text-slate-600 text-sm mt-1">You'll be notified when something happens.</p>
                </div>
            ) : (
                <div className="space-y-3">
                    {notifications.map(n => (
                        <div
                            key={n.id}
                            className={`${glassCard} p-5 flex items-start gap-4 transition-all cursor-pointer hover:bg-slate-700/50 ${!n.isRead ? 'border-indigo-500/30' : ''}`}
                            onClick={() => !n.isRead && markRead(n.id)}
                        >
                            <div className={`mt-1 w-2.5 h-2.5 rounded-full shrink-0 ${n.isRead ? 'bg-slate-600' : 'bg-indigo-400 shadow-[0_0_8px_rgba(99,102,241,0.8)]'}`}></div>
                            <div className="flex-1 min-w-0">
                                <p className={`text-sm leading-relaxed ${n.isRead ? 'text-slate-400' : 'text-white font-medium'}`}>
                                    {n.message}
                                </p>
                                <p className="text-xs text-slate-600 mt-1">
                                    {n.createdAt ? new Date(n.createdAt).toLocaleString() : ''}
                                </p>
                            </div>
                            {!n.isRead && (
                                <span className="text-xs bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 px-2 py-0.5 rounded-full font-bold shrink-0">New</span>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Notifications;
