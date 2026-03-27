import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axiosConfig';
import { Calendar, MapPin, Clock, ExternalLink } from 'lucide-react';

const Dashboard = () => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const response = await api.get('/events');
                setEvents(response.data);
            } catch (err) {
                console.error("Failed to fetch events", err);
            } finally {
                setLoading(false);
            }
        };
        fetchEvents();
    }, []);

    if (loading) {
        return <div className="flex justify-center items-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-b-4 border-indigo-600"></div></div>;
    }

    return (
        <div className="py-4">
            <div className="mb-10 text-center sm:text-left">
                <h1 className="text-4xl font-extrabold text-white tracking-tight">Discover Opportunities</h1>
                <p className="text-slate-300 mt-3 text-lg">Find and join volunteer events happening in your community.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {events.length === 0 ? (
                    <div className="col-span-full text-center py-20 bg-slate-900/40 backdrop-blur-xl rounded-[2rem] border border-white/10 shadow-2xl">
                        <h3 className="text-2xl font-bold text-white">No events found</h3>
                        <p className="text-slate-400 mt-2 text-lg">There are currently no upcoming volunteer events.</p>
                    </div>
                ) : (
                    events.map((event) => (
                        <div key={event.id} className="bg-slate-900/40 backdrop-blur-xl rounded-[2rem] border border-white/10 shadow-2xl overflow-hidden hover:-translate-y-1 hover:bg-slate-900/60 hover:shadow-indigo-500/20 transition-all duration-300 group flex flex-col">
                            <div className="h-56 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-6 flex flex-col justify-end relative overflow-hidden">
                                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500"></div>
                                <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
                                <h3 className="text-2xl font-bold text-white relative z-10 group-hover:scale-[1.02] transition-transform origin-left leading-tight">{event.title}</h3>
                            </div>
                            <div className="p-6 flex-1 flex flex-col">
                                <p className="text-slate-300 text-sm line-clamp-3 mb-6 flex-1 leading-relaxed">{event.description}</p>
                                <div className="space-y-3 mb-8">
                                    <div className="flex items-center text-sm font-medium text-slate-300 bg-indigo-500/10 border border-indigo-500/20 p-2 rounded-lg">
                                        <Calendar className="w-4 h-4 mr-3 text-indigo-400" />
                                        <span>{new Date(event.date).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}</span>
                                    </div>
                                    <div className="flex items-center text-sm font-medium text-slate-300 bg-purple-500/10 border border-purple-500/20 p-2 rounded-lg">
                                        <MapPin className="w-4 h-4 mr-3 text-purple-400" />
                                        <span>{event.location}</span>
                                    </div>
                                    <div className="flex items-center text-sm font-medium text-slate-300 bg-pink-500/10 border border-pink-500/20 p-2 rounded-lg">
                                        <Clock className="w-4 h-4 mr-3 text-pink-400" />
                                        <span>Org: {event.organizerName}</span>
                                    </div>
                                </div>
                                <Link to={`/events/${event.id}`} className="w-full bg-indigo-600/20 border-2 border-indigo-400/30 text-indigo-300 hover:bg-indigo-500/40 hover:text-white hover:border-indigo-400/50 py-3 rounded-xl font-bold transition-all duration-300 flex justify-center items-center group/btn shadow-sm">
                                    View Details <ExternalLink className="w-4 h-4 ml-2 opacity-50 group-hover/btn:opacity-100 transition-opacity" />
                                </Link>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default Dashboard;
