import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../api/axiosConfig';
import { useAuth } from '../../contexts/AuthContext';
import { Calendar, MapPin, Clock, User, ArrowLeft, CheckCircle } from 'lucide-react';

const EventDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const [event, setEvent] = useState(null);
    const [loading, setLoading] = useState(true);
    const [applying, setApplying] = useState(false);
    const [applicationStatus, setApplicationStatus] = useState(null); // PENDING, APPROVED, REJECTED
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchEventDetails = async () => {
            try {
                const response = await api.get(`/events/${id}`);
                setEvent(response.data);

                // If user is volunteer, check if they already applied
                if (user && user.roles.includes('ROLE_VOLUNTEER')) {
                    const partRes = await api.get('/participations/my-participations');
                    const myApp = partRes.data.find(p => p.eventId === parseInt(id));
                    if (myApp) setApplicationStatus(myApp.status);
                }
            } catch (err) {
                setError('Failed to load event details.');
            } finally {
                setLoading(false);
            }
        };
        fetchEventDetails();
    }, [id, user]);

    const handleApply = async () => {
        setApplying(true);
        try {
            const response = await api.post(`/participations/apply/${id}`);
            setApplicationStatus(response.data.status);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to apply for event.');
        } finally {
            setApplying(false);
        }
    };

    if (loading) return <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mt-20"></div>;
    if (error) return <div className="text-red-500 text-center mt-20">{error}</div>;
    if (!event) return null;

    return (
        <div className="max-w-4xl mx-auto py-6">
            <button onClick={() => navigate(-1)} className="flex items-center text-slate-400 hover:text-white mb-8 transition-colors font-medium group">
                <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" /> Back to Discover
            </button>

            <div className="bg-slate-900/40 backdrop-blur-2xl rounded-[2.5rem] shadow-2xl border border-white/10 overflow-hidden">
                <div className="h-72 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 p-10 flex flex-col justify-end relative overflow-hidden">
                    <div className="absolute inset-0 bg-black/10"></div>
                    <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/20 rounded-full blur-3xl"></div>
                    <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-2 relative z-10">{event.title}</h1>
                </div>

                <div className="p-8 md:p-12">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        <div className="md:col-span-2 space-y-8">
                            <div>
                                <h3 className="text-2xl font-bold text-white mb-4 flex items-center">
                                    <span className="w-8 h-8 rounded-lg bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center mr-3 text-indigo-400 font-black">i</span>
                                    About this event
                                </h3>
                                <p className="text-slate-300 text-lg leading-relaxed whitespace-pre-wrap">{event.description}</p>
                            </div>
                        </div>

                        <div className="bg-slate-800/50 backdrop-blur-xl p-8 rounded-3xl border border-white/10 shadow-2xl h-fit space-y-6 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-bl-full -z-10 blur-xl"></div>

                            <h3 className="font-bold text-white mb-6 uppercase text-sm tracking-widest text-indigo-400">Event Details</h3>

                            <div className="flex items-start text-slate-300">
                                <div className="w-10 h-10 rounded-full bg-indigo-500/20 border border-indigo-500/20 flex items-center justify-center mr-4 shrink-0">
                                    <Calendar className="w-5 h-5 text-indigo-400" />
                                </div>
                                <div>
                                    <p className="font-bold text-white">Date</p>
                                    <p className="mt-1">{new Date(event.date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                                </div>
                            </div>

                            <div className="flex items-start text-slate-300">
                                <div className="w-10 h-10 rounded-full bg-purple-500/20 border border-purple-500/20 flex items-center justify-center mr-4 shrink-0">
                                    <MapPin className="w-5 h-5 text-purple-400" />
                                </div>
                                <div>
                                    <p className="font-bold text-white">Location</p>
                                    <p className="mt-1">{event.location}</p>
                                </div>
                            </div>

                            <div className="flex items-start text-slate-300">
                                <div className="w-10 h-10 rounded-full bg-pink-500/20 border border-pink-500/20 flex items-center justify-center mr-4 shrink-0">
                                    <User className="w-5 h-5 text-pink-400" />
                                </div>
                                <div>
                                    <p className="font-bold text-white">Organizer</p>
                                    <p className="mt-1">{event.organizerName}</p>
                                </div>
                            </div>

                            {user?.roles.includes('ROLE_VOLUNTEER') && (
                                <div className="mt-8 pt-8 border-t border-white/10">
                                    {applicationStatus ? (
                                        <div className={`flex items-center justify-center p-4 rounded-xl font-bold shadow-sm backdrop-blur-md ${applicationStatus === 'APPROVED' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30' :
                                            applicationStatus === 'PENDING' ? 'bg-amber-500/20 text-amber-300 border border-amber-400/30' :
                                                'bg-rose-500/20 text-rose-300 border border-rose-400/30'
                                            }`}>
                                            <CheckCircle className="w-5 h-5 mr-2" />
                                            Status: {applicationStatus}
                                        </div>
                                    ) : (
                                        <button
                                            onClick={handleApply}
                                            disabled={applying}
                                            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 rounded-xl font-bold hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:-translate-y-0.5 disabled:opacity-70 disabled:hover:translate-y-0"
                                        >
                                            {applying ? 'Submitting Application...' : 'Apply to Volunteer'}
                                        </button>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EventDetails;
