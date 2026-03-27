import { useState, useEffect } from 'react';
import api from '../../api/axiosConfig';
import { useAuth } from '../../contexts/AuthContext';
import { Calendar, CheckCircle, MessageSquare } from 'lucide-react';
import { Link } from 'react-router-dom';

const VolunteerProfile = () => {
    const { user } = useAuth();
    const [participations, setParticipations] = useState([]);
    const [loading, setLoading] = useState(true);

    // Feedback State
    const [selectedEventId, setSelectedEventId] = useState(null);
    const [feedback, setFeedback] = useState({ rating: 5, comments: '' });
    const [feedbackSuccess, setFeedbackSuccess] = useState('');

    useEffect(() => {
        fetchMyParticipations();
    }, []);

    const fetchMyParticipations = async () => {
        try {
            const response = await api.get('/participations/my-participations');
            setParticipations(response.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const submitFeedback = async (e) => {
        e.preventDefault();
        try {
            await api.post('/feedback/submit', {
                eventId: selectedEventId,
                rating: parseInt(feedback.rating),
                comments: feedback.comments
            });
            setFeedbackSuccess('Thank you for your feedback!');
            setTimeout(() => {
                setSelectedEventId(null);
                setFeedbackSuccess('');
                setFeedback({ rating: 5, comments: '' });
            }, 3000);
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to submit feedback');
        }
    };

    if (loading) return <div className="text-center mt-20">Loading profile...</div>;

    return (
        <div className="space-y-8 py-4">
            <div className="bg-slate-900/40 backdrop-blur-xl p-8 sm:p-10 rounded-[2.5rem] border border-white/10 shadow-xl shadow-indigo-500/10 flex flex-col sm:flex-row items-center space-y-6 sm:space-y-0 sm:space-x-8 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl -z-10 group-hover:bg-purple-500/20 transition-colors duration-1000"></div>
                <div className="w-24 h-24 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-[1.5rem] flex items-center justify-center shadow-lg shadow-indigo-500/30 shrink-0 transform group-hover:rotate-6 transition-transform">
                    <span className="text-4xl font-extrabold text-white">{user.name.charAt(0)}</span>
                </div>
                <div className="text-center sm:text-left">
                    <h1 className="text-4xl font-extrabold text-white tracking-tight">{user.name}</h1>
                    <p className="text-lg font-medium text-indigo-300 mt-1 flex items-center justify-center sm:justify-start">
                        <span className="bg-indigo-500/20 text-indigo-400 px-3 py-1 rounded-lg text-sm font-bold uppercase tracking-widest mr-3 border border-indigo-500/30">Volunteer</span>
                        {user.email}
                    </p>
                </div>
            </div>

            <div>
                <h2 className="text-2xl font-extrabold text-white mb-6 pl-2">My Event History</h2>

                {participations.length === 0 ? (
                    <div className="text-center p-16 bg-slate-900/40 backdrop-blur-xl rounded-[2.5rem] border border-white/10 shadow-xl shadow-indigo-500/10 relative overflow-hidden">
                        <div className="absolute bottom-0 left-0 w-40 h-40 bg-pink-500/20 rounded-full blur-3xl"></div>
                        <p className="text-slate-400 mb-6 text-lg font-medium relative z-10">You haven't joined any events yet.</p>
                        <Link to="/dashboard" className="inline-flex relative z-10 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-4 rounded-xl font-bold hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:-translate-y-1">Find Opportunities</Link>
                    </div>
                ) : (
                    <div className="grid gap-6">
                        {participations.map(p => (
                            <div key={p.id} className="bg-slate-900/40 backdrop-blur-md p-6 sm:p-8 rounded-[2rem] shadow-lg shadow-indigo-500/10 border border-white/10 flex flex-col md:flex-row md:items-center justify-between hover:shadow-xl hover:shadow-indigo-500/20 transition-all duration-300 group hover:-translate-y-1 hover:bg-slate-900/60">
                                <div className="flex-1">
                                    <h3 className="font-extrabold text-2xl text-white mb-2 group-hover:text-indigo-300 transition-colors">{p.eventTitle}</h3>
                                    <div className="flex items-center text-sm font-medium text-slate-400 bg-slate-800/50 w-fit px-3 py-1.5 rounded-lg border border-white/5">
                                        <Calendar className="w-4 h-4 mr-2 text-indigo-400" />
                                        Applied {new Date(p.appliedAt).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}
                                    </div>
                                </div>

                                <div className="mt-6 md:mt-0 flex items-center space-x-4">
                                    <span className={`px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest flex items-center border ${p.status === 'APPROVED' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' :
                                        p.status === 'REJECTED' ? 'bg-rose-500/10 text-rose-400 border-rose-500/30' :
                                            'bg-amber-500/10 text-amber-400 border-amber-500/30'
                                        } shadow-sm`}>
                                        {p.status === 'APPROVED' && <CheckCircle className="w-4 h-4 mr-2" />}
                                        {p.status}
                                    </span>

                                    {p.attended && (
                                        <span className="px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest flex items-center bg-indigo-500/10 text-indigo-400 border border-indigo-500/30 shadow-sm">
                                            <CheckCircle className="w-4 h-4 mr-2" />
                                            Attended ({p.hoursContributed || 0} hrs)
                                        </span>
                                    )}

                                    {p.status === 'APPROVED' && (
                                        <button
                                            onClick={() => setSelectedEventId(p.eventId)}
                                            className="bg-indigo-500/10 text-indigo-400 hover:bg-indigo-600 hover:text-white p-3 rounded-xl transition-colors border border-indigo-500/30 shadow-sm flex items-center group/btn"
                                            title="Leave Feedback"
                                        >
                                            <MessageSquare className="w-5 h-5 group-hover/btn:scale-110 transition-transform" />
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Feedback Modal */}
            {selectedEventId && (
                <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
                    <div className="bg-slate-900/80 backdrop-blur-2xl rounded-[2.5rem] max-w-lg w-full p-8 sm:p-10 shadow-2xl border border-white/20 animate-in zoom-in-95 duration-300 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl -z-10"></div>

                        <h3 className="text-3xl font-extrabold text-white mb-8 tracking-tight">How was the event?</h3>

                        {feedbackSuccess ? (
                            <div className="bg-emerald-500/10 text-emerald-400 p-6 rounded-2xl flex flex-col items-center justify-center font-bold border border-emerald-500/20 shadow-sm animate-in fade-in">
                                <CheckCircle className="w-12 h-12 mb-3 text-emerald-500" />
                                {feedbackSuccess}
                            </div>
                        ) : (
                            <form onSubmit={submitFeedback} className="space-y-6 relative z-10">
                                <div className="bg-slate-800/50 p-6 rounded-2xl border border-white/10 shadow-sm">
                                    <label className="block text-sm font-bold text-slate-300 mb-4 text-center">Tap to Rate (1-5 Stars)</label>
                                    <input type="range" min="1" max="5" value={feedback.rating} onChange={e => setFeedback({ ...feedback, rating: e.target.value })} className="w-full accent-indigo-500 cursor-pointer h-2 bg-slate-700 rounded-lg appearance-none" />
                                    <div className="text-center font-black text-3xl text-indigo-400 mt-4 tracking-tighter">
                                        {feedback.rating} <span className="text-lg text-indigo-300/50 font-bold ml-1">Stars</span>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-slate-300 mb-2 pl-2">Your Comments</label>
                                    <textarea required rows="4" className="w-full bg-slate-800/50 backdrop-blur-sm border border-white/10 rounded-xl p-4 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-white placeholder-slate-500 transition-all shadow-sm resize-none" placeholder="Share your experience..." value={feedback.comments} onChange={e => setFeedback({ ...feedback, comments: e.target.value })}></textarea>
                                </div>

                                <div className="flex justify-end space-x-4 pt-4">
                                    <button type="button" onClick={() => setSelectedEventId(null)} className="px-6 py-3 font-bold bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white rounded-xl transition-colors">Cancel</button>
                                    <button type="submit" className="px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold rounded-xl shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:-translate-y-0.5 transition-all">Submit Review</button>
                                </div>
                            </form>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default VolunteerProfile;
