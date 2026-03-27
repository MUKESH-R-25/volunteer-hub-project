import { useState, useEffect } from 'react';
import api from '../../api/axiosConfig';
import { useAuth } from '../../contexts/AuthContext';
import { PlusCircle, Users, Check, X, Calendar } from 'lucide-react';

const OrganizerPanel = () => {
    const { user } = useAuth();
    const [events, setEvents] = useState([]);
    const [participations, setParticipations] = useState({});
    const [loading, setLoading] = useState(true);

    // New Event Form State
    const [showForm, setShowForm] = useState(false);
    const [newEvent, setNewEvent] = useState({ title: '', description: '', date: '', location: '' });
    const [attendanceData, setAttendanceData] = useState({}); // { participationId: { attended: bool, hours: int } }

    useEffect(() => {
        fetchMyEvents();
    }, []);

    const fetchMyEvents = async () => {
        try {
            const response = await api.get('/events/organizer');
            setEvents(response.data);

            // Fetch participations for each event
            response.data.forEach(event => {
                fetchParticipations(event.id);
            });
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const fetchParticipations = async (eventId) => {
        try {
            const response = await api.get(`/participations/event/${eventId}`);
            setParticipations(prev => ({ ...prev, [eventId]: response.data }));
        } catch (err) {
            console.error(err);
        }
    };

    const handleCreateEvent = async (e) => {
        e.preventDefault();
        try {
            await api.post('/events', newEvent);
            setShowForm(false);
            setNewEvent({ title: '', description: '', date: '', location: '' });
            fetchMyEvents();
        } catch (err) {
            alert('Failed to create event');
        }
    };

    const handleStatusUpdate = async (participationId, eventId, status) => {
        try {
            await api.patch(`/participations/${participationId}/status?status=${status}`);
            fetchParticipations(eventId); // Refresh list
        } catch (err) {
            alert('Failed to update status');
        }
    };

    const handleAttendanceUpdate = async (participationId, eventId) => {
        const data = attendanceData[participationId] || { attended: true, hours: 0 };
        try {
            await api.patch(`/participations/${participationId}/attendance?attended=${data.attended}&hours=${data.hours || 0}`);
            fetchParticipations(eventId);
            alert('Attendance updated successfully');
        } catch (err) {
            alert('Failed to update attendance');
        }
    };

    if (loading) return <div className="text-center mt-20">Loading panel...</div>;

    return (
        <div className="space-y-8 py-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-slate-900/40 backdrop-blur-xl p-8 rounded-[2rem] border border-white/10 shadow-2xl mb-10 relative overflow-hidden">
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-indigo-500/20 rounded-full blur-3xl"></div>
                <div className="relative z-10">
                    <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">Organizer Panel</h1>
                    <p className="text-slate-300 mt-2 text-lg font-medium">Manage your events and volunteer applications seamlessly.</p>
                </div>
                <button
                    onClick={() => setShowForm(!showForm)}
                    className="mt-4 sm:mt-0 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3.5 rounded-xl font-bold hover:from-indigo-700 hover:to-purple-700 transition-all flex items-center shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:-translate-y-0.5 group relative z-10"
                >
                    <PlusCircle className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                    {showForm ? 'Cancel Creation' : 'Create New Event'}
                </button>
            </div>

            {showForm && (
                <div className="bg-slate-800/60 backdrop-blur-2xl p-8 sm:p-10 rounded-[2.5rem] border border-white/10 shadow-2xl animate-in fade-in slide-in-from-top-4 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl -z-10"></div>

                    <h3 className="text-2xl font-extrabold text-white mb-8 flex items-center">
                        <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center mr-4 shadow-lg shadow-indigo-500/30">
                            <PlusCircle className="text-white w-6 h-6" />
                        </span>
                        Post a New Event
                    </h3>

                    <form onSubmit={handleCreateEvent} className="space-y-6 relative z-10">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-bold text-slate-300 mb-2">Event Title</label>
                                <input required type="text" placeholder="Beach Cleanup 2026" className="w-full px-4 py-3 border border-white/10 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all bg-slate-900/50 text-white placeholder-slate-500 backdrop-blur-sm focus:bg-slate-800 shadow-sm" value={newEvent.title} onChange={e => setNewEvent({ ...newEvent, title: e.target.value })} />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-300 mb-2">Location</label>
                                <input required type="text" placeholder="Santa Monica Pier" className="w-full px-4 py-3 border border-white/10 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all bg-slate-900/50 text-white placeholder-slate-500 backdrop-blur-sm focus:bg-slate-800 shadow-sm" value={newEvent.location} onChange={e => setNewEvent({ ...newEvent, location: e.target.value })} />
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-sm font-bold text-slate-300 mb-2">Date & Time</label>
                                <input required type="datetime-local" className="w-full px-4 py-3 border border-white/10 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all bg-slate-900/50 text-white placeholder-slate-500 backdrop-blur-sm focus:bg-slate-800 shadow-sm font-medium" value={newEvent.date} onChange={e => setNewEvent({ ...newEvent, date: e.target.value })} />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-slate-300 mb-2">Detailed Description</label>
                            <textarea required placeholder="Describe what volunteers will be doing..." rows="4" className="w-full px-4 py-3 border border-white/10 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all bg-slate-900/50 text-white placeholder-slate-500 backdrop-blur-sm focus:bg-slate-800 shadow-sm resize-none" value={newEvent.description} onChange={e => setNewEvent({ ...newEvent, description: e.target.value })} />
                        </div>

                        <div className="flex justify-end space-x-4 pt-4 border-t border-white/10">
                            <button type="button" onClick={() => setShowForm(false)} className="px-6 py-3 font-bold text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 rounded-xl transition-colors">Cancel</button>
                            <button type="submit" className="px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold rounded-xl shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 transition-all hover:-translate-y-0.5">Publish Event</button>
                        </div>
                    </form>
                </div>
            )}

            <div className="grid gap-8">
                {events.length === 0 && !showForm && (
                    <div className="text-center p-16 bg-slate-900/40 backdrop-blur-xl rounded-[2.5rem] border border-white/10 shadow-2xl">
                        <div className="w-20 h-20 bg-indigo-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Calendar className="w-10 h-10 text-indigo-400" />
                        </div>
                        <h3 className="text-3xl font-extrabold text-white">No events posted</h3>
                        <p className="text-slate-400 mt-3 text-lg">Click the button above to create your first volunteer opportunity!</p>
                    </div>
                )}

                {events.map(event => (
                    <div key={event.id} className="bg-slate-900/40 backdrop-blur-xl rounded-[2rem] border border-white/10 shadow-xl shadow-indigo-500/10 overflow-hidden group hover:shadow-2xl hover:shadow-indigo-500/20 transition-all duration-300">
                        <div className="bg-gradient-to-r from-indigo-900/30 to-purple-900/30 p-6 md:p-8 border-b border-indigo-500/20 hidden sm:flex justify-between items-center group-hover:from-indigo-900/50 group-hover:to-purple-900/50 transition-colors">
                            <div>
                                <h3 className="font-extrabold text-2xl text-white tracking-tight">{event.title}</h3>
                                <div className="flex items-center text-indigo-300 mt-2 font-medium">
                                    <Calendar className="w-5 h-5 mr-2" />
                                    {new Date(event.date).toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' })}
                                    <span className="mx-3 opacity-50">&bull;</span>
                                    <MapPin className="w-5 h-5 mr-2" />
                                    {event.location}
                                </div>
                            </div>
                            <div className="bg-slate-800/80 px-5 py-3 rounded-2xl shadow-sm border border-indigo-500/30 flex flex-col items-center justify-center min-w-[120px]">
                                <span className="text-3xl font-black text-indigo-400 leading-none">{participations[event.id]?.length || 0}</span>
                                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1 text-center">Applicants</span>
                            </div>
                        </div>

                        {/* Mobile Header Version */}
                        <div className="bg-gradient-to-r from-indigo-900/30 to-purple-900/30 p-6 sm:hidden border-b border-indigo-500/20">
                            <h3 className="font-extrabold text-xl text-white tracking-tight">{event.title}</h3>
                            <div className="flex flex-col text-indigo-300 mt-3 font-medium space-y-2 text-sm">
                                <span className="flex items-center"><Calendar className="w-4 h-4 mr-2" /> {new Date(event.date).toLocaleDateString()}</span>
                                <span className="flex items-center"><MapPin className="w-4 h-4 mr-2" /> {event.location}</span>
                                <span className="flex items-center"><Users className="w-4 h-4 mr-2" /> {participations[event.id]?.length || 0} Applicants</span>
                            </div>
                        </div>

                        <div className="p-0">
                            {participations[event.id]?.length > 0 ? (
                                <ul className="divide-y divide-white/5">
                                    {participations[event.id].map(p => (
                                        <li key={p.id} className="p-6 md:px-8 flex flex-col sm:flex-row sm:items-center justify-between hover:bg-slate-800/50 transition-colors">
                                            <div className="mb-4 sm:mb-0 flex items-center">
                                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg mr-4 border border-white/20 shadow-sm">
                                                    {p.volunteerName.charAt(0).toUpperCase()}
                                                </div>
                                                <div>
                                                    <p className="font-bold text-white text-lg">{p.volunteerName}</p>
                                                    <p className="text-sm font-medium text-slate-400">Applied {new Date(p.appliedAt).toLocaleDateString()}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center space-x-4 pl-16 sm:pl-0">
                                                <span className={`text-xs font-black uppercase tracking-widest px-4 py-2 rounded-xl flex items-center border ${p.status === 'APPROVED' ? 'bg-emerald-50 text-emerald-600 border-emerald-200' :
                                                    p.status === 'REJECTED' ? 'bg-rose-50 text-rose-600 border-rose-200' :
                                                        'bg-amber-50 text-amber-600 border-amber-200'
                                                    }`}>
                                                    {p.status === 'APPROVED' && <Check className="w-3 h-3 mr-1.5" />}
                                                    {p.status === 'REJECTED' && <X className="w-3 h-3 mr-1.5" />}
                                                    {p.status}
                                                </span>

                                                {p.status === 'PENDING' && (
                                                    <div className="flex space-x-2">
                                                        <button onClick={() => handleStatusUpdate(p.id, event.id, 'APPROVED')} className="p-2.5 text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500 hover:text-white border border-emerald-500/20 rounded-xl transition-all shadow-sm" title="Approve">
                                                            <Check className="w-5 h-5" />
                                                        </button>
                                                        <button onClick={() => handleStatusUpdate(p.id, event.id, 'REJECTED')} className="p-2.5 text-rose-400 bg-rose-500/10 hover:bg-rose-500 hover:text-white border border-rose-500/20 rounded-xl transition-all shadow-sm" title="Reject">
                                                            <X className="w-5 h-5" />
                                                        </button>
                                                    </div>
                                                )}

                                                {p.status === 'APPROVED' && (
                                                    <div className="flex items-center space-x-3 bg-slate-800/80 p-3 rounded-2xl border border-white/5">
                                                        <div className="flex flex-col">
                                                            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1 px-1">Hours</label>
                                                            <input
                                                                type="number"
                                                                min="0"
                                                                placeholder="Hrs"
                                                                className="w-16 bg-slate-900 border border-white/10 rounded-lg px-2 py-1 text-sm text-white focus:ring-1 focus:ring-indigo-500 outline-none"
                                                                value={attendanceData[p.id]?.hours ?? p.hoursContributed ?? ''}
                                                                onChange={(e) => setAttendanceData({
                                                                    ...attendanceData,
                                                                    [p.id]: { ...attendanceData[p.id], hours: e.target.value }
                                                                })}
                                                            />
                                                        </div>
                                                        <button
                                                            onClick={() => handleAttendanceUpdate(p.id, event.id)}
                                                            className={`mt-4 px-4 py-2 rounded-xl text-xs font-bold transition-all ${p.attended ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-500/20'}`}
                                                        >
                                                            {p.attended ? 'Marked Attended' : 'Mark Attendance'}
                                                        </button>
                                                    </div>
                                                )}
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <div className="p-10 text-center flex flex-col items-center justify-center bg-slate-900/20">
                                    <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mb-4 border border-white/5">
                                        <Users className="w-8 h-8 text-slate-500" />
                                    </div>
                                    <p className="font-medium text-slate-400 text-lg">No one has applied to this event yet.</p>
                                    <p className="text-slate-500 mt-1">Applicants will appear here.</p>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default OrganizerPanel;
