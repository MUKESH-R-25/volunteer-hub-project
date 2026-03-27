import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axiosConfig';
import { useAuth } from '../../contexts/AuthContext';
import { PlusCircle, Calendar, Users, Check, X, ClipboardList, Star, Trash2, Edit3, Settings } from 'lucide-react';

const OrganizerDashboard = () => {
    const { user } = useAuth();
    const [events, setEvents] = useState([]);
    const [participations, setParticipations] = useState({});
    const [loading, setLoading] = useState(true);
    const [showEventForm, setShowEventForm] = useState(false);
    const [newEvent, setNewEvent] = useState({ title: '', description: '', date: '', location: '', maxVolunteers: 10, category: 'General' });
    const [attendanceData, setAttendanceData] = useState({});

    useEffect(() => {
        fetchMyEvents();
    }, []);

    const fetchMyEvents = async () => {
        try {
            const response = await api.get('/events/organizer');
            setEvents(response.data);
            response.data.forEach(event => fetchParticipations(event.id));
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
            setShowEventForm(false);
            setNewEvent({ title: '', description: '', date: '', location: '', maxVolunteers: 10, category: 'General' });
            fetchMyEvents();
        } catch (err) {
            alert('Failed to create event. Make sure you are verified!');
        }
    };

    const handleDeleteEvent = async (id) => {
        if (!window.confirm('Are you sure you want to delete this event?')) return;
        try {
            await api.delete(`/events/${id}`);
            fetchMyEvents();
        } catch (err) {
            alert('Failed to delete event');
        }
    };

    const handleStatusUpdate = async (pId, eId, status) => {
        try {
            const endpoint = `/participations/participation/${pId}/${status.toLowerCase()}`;
            await api.put(endpoint);
            fetchParticipations(eId);
        } catch (err) {
            alert('Failed to update status');
        }
    };

    const markAttendance = async (pId, eId) => {
        const data = attendanceData[pId] || { hours: 0 };
        try {
            await api.patch(`/participations/${pId}/attendance?attended=true&hours=${data.hours}`);
            fetchParticipations(eId);
            alert('Attendance marked!');
        } catch (err) {
            alert('Failed to mark attendance');
        }
    };

    if (loading) return <div className="text-center mt-20">Loading organizer workspace...</div>;

    return (
        <div className="space-y-10 py-4">
            {/* Header section with Stats */}
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 bg-slate-900/40 backdrop-blur-xl p-8 rounded-[2rem] border border-white/10 shadow-2xl relative overflow-hidden">
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-indigo-500/20 rounded-full blur-3xl"></div>
                <div>
                    <h1 className="text-4xl font-black text-white tracking-tight">Organizer Workspace</h1>
                    <p className="text-slate-400 mt-2 text-lg font-medium">Create impactful events and manage your volunteers.</p>
                </div>
                <button
                    onClick={() => setShowEventForm(!showEventForm)}
                    className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-black hover:bg-indigo-700 transition-all flex items-center shadow-lg shadow-indigo-500/30 hover:-translate-y-1 group"
                >
                    <PlusCircle className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                    {showEventForm ? 'Cancel' : 'New Event'}
                </button>
            </div>

            {showEventForm && (
                <div className="bg-slate-800/80 backdrop-blur-2xl p-8 rounded-[2.5rem] border border-white/10 shadow-2xl animate-in slide-in-from-top-4">
                    <h3 className="text-2xl font-bold text-white mb-6">Event Details</h3>
                    <form onSubmit={handleCreateEvent} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <input required type="text" placeholder="Event Title" className="bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white" value={newEvent.title} onChange={e => setNewEvent({ ...newEvent, title: e.target.value })} />
                        <input required type="text" placeholder="Location" className="bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white" value={newEvent.location} onChange={e => setNewEvent({ ...newEvent, location: e.target.value })} />
                        <input required type="datetime-local" className="bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white" value={newEvent.date} onChange={e => setNewEvent({ ...newEvent, date: e.target.value })} />
                        <input required type="number" placeholder="Max Volunteers" className="bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white" value={newEvent.maxVolunteers} onChange={e => setNewEvent({ ...newEvent, maxVolunteers: e.target.value })} />
                        <textarea required placeholder="Description" className="md:col-span-2 bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white h-32" value={newEvent.description} onChange={e => setNewEvent({ ...newEvent, description: e.target.value })} />
                        <button type="submit" className="md:col-span-2 bg-indigo-600 text-white py-4 rounded-xl font-bold">Publish Event</button>
                    </form>
                </div>
            )}

            {/* Events List */}
            <div className="space-y-8">
                {events.map(event => (
                    <div key={event.id} className="bg-slate-900/30 backdrop-blur-md rounded-[2.5rem] border border-white/10 overflow-hidden shadow-xl">
                        <div className="p-8 border-b border-white/5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white/5">
                            <div>
                                <h3 className="text-2xl font-black text-white">{event.title}</h3>
                                <div className="flex items-center gap-4 mt-2 text-sm font-bold text-slate-400">
                                    <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4 text-indigo-400" /> {new Date(event.date).toLocaleDateString()}</span>
                                    <span className="flex items-center gap-1.5"><Users className="w-4 h-4 text-purple-400" /> {participations[event.id]?.length || 0} Joined</span>
                                    <span className={`px-3 py-1 rounded-lg text-[10px] uppercase border ${event.status === 'CLOSED' ? 'border-rose-500/50 text-rose-400 bg-rose-500/10' : 'border-emerald-500/50 text-emerald-400 bg-emerald-500/10'}`}>
                                        {event.status}
                                    </span>
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <button onClick={() => handleDeleteEvent(event.id)} className="p-3 bg-rose-500/10 text-rose-400 rounded-xl hover:bg-rose-500 transition-colors hover:text-white" title="Delete">
                                    <Trash2 className="w-5 h-5" />
                                </button>
                                <button className="p-3 bg-indigo-500/10 text-indigo-400 rounded-xl hover:bg-indigo-500 transition-colors hover:text-white" title="Settings">
                                    <Settings className="w-5 h-5" />
                                </button>
                            </div>
                        </div>

                        {/* Volunteers List */}
                        <div className="p-6 md:p-8">
                            <h4 className="text-sm font-black text-slate-500 uppercase tracking-widest mb-6 flex items-center gap-2">
                                <ClipboardList className="w-4 h-4" /> Participation Requests
                            </h4>

                            {participations[event.id]?.length > 0 ? (
                                <div className="space-y-3">
                                    {participations[event.id].map(p => (
                                        <div key={p.id} className="bg-slate-800/40 p-5 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border border-white/5 hover:bg-slate-800/60 transition-all">
                                            <div className="flex items-center gap-4">
                                                <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-lg flex items-center justify-center font-bold text-white">
                                                    {p.volunteerName.charAt(0)}
                                                </div>
                                                <div>
                                                    <p className="font-bold text-white">{p.volunteerName}</p>
                                                    <p className="text-xs text-slate-500">Joined {new Date(p.appliedAt).toLocaleDateString()}</p>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-3 w-full sm:w-auto">
                                                {p.status === 'PENDING' ? (
                                                    <div className="flex gap-2 w-full sm:w-auto">
                                                        <button onClick={() => handleStatusUpdate(p.id, event.id, 'APPROVED')} className="flex-1 sm:flex-none px-4 py-2 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 rounded-lg text-xs font-bold hover:bg-emerald-500 transition-colors hover:text-white flex items-center justify-center gap-1.5">
                                                            <Check className="w-4 h-4" /> Approve
                                                        </button>
                                                        <button onClick={() => handleStatusUpdate(p.id, event.id, 'REJECTED')} className="flex-1 sm:flex-none px-4 py-2 bg-rose-500/10 text-rose-400 border border-rose-500/30 rounded-lg text-xs font-bold hover:bg-rose-500 transition-colors hover:text-white flex items-center justify-center gap-1.5">
                                                            <X className="w-4 h-4" /> Reject
                                                        </button>
                                                    </div>
                                                ) : (
                                                    <div className="flex items-center gap-4 w-full justify-between sm:justify-end">
                                                        <span className={`text-[10px] font-black tracking-widest px-2.5 py-1 rounded-md ${p.status === 'APPROVED' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
                                                            {p.status}
                                                        </span>
                                                        {p.status === 'APPROVED' && (
                                                            <div className="flex items-center gap-2">
                                                                <input
                                                                    type="number"
                                                                    placeholder="Hrs"
                                                                    className="w-14 bg-slate-900 border border-white/10 rounded-lg px-2 py-1 text-xs text-white"
                                                                    value={attendanceData[p.id]?.hours || p.hoursContributed || ''}
                                                                    onChange={(e) => setAttendanceData({ ...attendanceData, [p.id]: { hours: e.target.value } })}
                                                                />
                                                                <button onClick={() => markAttendance(p.id, event.id)} className={`px-4 py-1.5 rounded-lg text-[10px] font-black transition-all ${p.attended ? 'bg-emerald-500 text-white' : 'bg-indigo-600 text-white hover:bg-indigo-700'}`}>
                                                                    {p.attended ? 'Marked' : 'Mark Attendance'}
                                                                </button>
                                                            </div>
                                                        )}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-10 bg-slate-900/20 rounded-2xl border border-dashed border-white/10">
                                    <p className="text-slate-500 font-medium">No one has joined yet.</p>
                                </div>
                            )}
                        </div>
                    </div>
                ))}

                {events.length === 0 && !loading && (
                    <div className="text-center py-24 bg-slate-900/40 backdrop-blur-xl rounded-[3rem] border border-white/10 shadow-2xl">
                        <div className="w-20 h-20 bg-indigo-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                            <PlusCircle className="w-10 h-10 text-indigo-400" />
                        </div>
                        <h3 className="text-3xl font-black text-white">Ready to start?</h3>
                        <p className="text-slate-400 mt-2 text-lg">Create your first volunteer event using the button above.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default OrganizerDashboard;
