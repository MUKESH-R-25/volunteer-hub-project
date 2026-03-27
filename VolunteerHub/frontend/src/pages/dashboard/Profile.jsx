import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import api from '../../api/axiosConfig';
import { User, Phone, MapPin, Award, Building, Save, CheckCircle } from 'lucide-react';

const Profile = () => {
    const { user } = useAuth();
    const [profile, setProfile] = useState({
        phone: '',
        address: '',
        skills: '',
        organizationDetails: ''
    });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState('');

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const res = await api.get('/profile');
            if (res.data) {
                setProfile({
                    phone: res.data.phone || '',
                    address: res.data.address || '',
                    skills: res.data.skills || '',
                    organizationDetails: res.data.organizationDetails || ''
                });
            }
        } catch (err) {
            console.error("Failed to fetch profile", err);
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async (e) => {
        e.preventDefault();
        setSaving(true);
        setMessage('');
        try {
            await api.put('/profile', profile);
            setMessage('Profile updated successfully!');
            setTimeout(() => setMessage(''), 3000);
        } catch (err) {
            console.error("Failed to update profile", err);
            setMessage('Failed to update profile.');
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <div className="flex justify-center items-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-b-4 border-indigo-600"></div></div>;

    const isOrganizer = user?.roles?.includes('ROLE_ORGANIZER');

    return (
        <div className="max-w-4xl mx-auto py-8 px-4">
            <div className="bg-slate-900/40 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/10 shadow-2xl relative overflow-hidden">
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-indigo-500/20 rounded-full blur-3xl"></div>

                <div className="relative z-10">
                    <div className="flex flex-col md:flex-row items-center gap-8 mb-10 pb-10 border-b border-white/10">
                        <div className="w-24 h-24 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center text-white text-4xl font-bold shadow-lg shadow-indigo-500/30">
                            {user?.name?.charAt(0)}
                        </div>
                        <div className="text-center md:text-left">
                            <h1 className="text-3xl font-extrabold text-white">{user?.name}</h1>
                            <p className="text-indigo-400 font-medium">{user?.email}</p>
                            <div className="mt-2 inline-block px-3 py-1 bg-indigo-500/20 border border-indigo-500/30 rounded-lg text-xs font-bold text-indigo-300 uppercase tracking-widest">
                                {isOrganizer ? 'Organizer' : 'Volunteer'}
                            </div>
                        </div>
                    </div>

                    {message && (
                        <div className={`mb-8 p-4 rounded-xl flex items-center gap-3 animate-in fade-in slide-in-from-top-2 ${message.includes('success') ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-300' : 'bg-rose-500/10 border border-rose-500/30 text-rose-300'}`}>
                            {message.includes('success') ? <CheckCircle className="w-5 h-5" /> : <Award className="w-5 h-5" />}
                            <p className="text-sm font-bold">{message}</p>
                        </div>
                    )}

                    <form onSubmit={handleSave} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-bold text-slate-300 mb-2 flex items-center gap-2">
                                    <Phone className="w-4 h-4 text-indigo-400" /> Phone Number
                                </label>
                                <input
                                    type="text"
                                    className="w-full bg-slate-800/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                                    placeholder="+91 98765 43210"
                                    value={profile.phone}
                                    onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-slate-300 mb-2 flex items-center gap-2">
                                    <MapPin className="w-4 h-4 text-indigo-400" /> Address
                                </label>
                                <textarea
                                    className="w-full bg-slate-800/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all resize-none"
                                    placeholder="Enter your full address"
                                    rows="3"
                                    value={profile.address}
                                    onChange={(e) => setProfile({ ...profile, address: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="space-y-6">
                            {isOrganizer ? (
                                <div>
                                    <label className="block text-sm font-bold text-slate-300 mb-2 flex items-center gap-2">
                                        <Building className="w-4 h-4 text-indigo-400" /> Organization Details
                                    </label>
                                    <textarea
                                        className="w-full bg-slate-800/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all resize-none"
                                        placeholder="Briefly describe your organization"
                                        rows="6"
                                        value={profile.organizationDetails}
                                        onChange={(e) => setProfile({ ...profile, organizationDetails: e.target.value })}
                                    />
                                </div>
                            ) : (
                                <div>
                                    <label className="block text-sm font-bold text-slate-300 mb-2 flex items-center gap-2">
                                        <Award className="w-4 h-4 text-indigo-400" /> Skills
                                    </label>
                                    <textarea
                                        className="w-full bg-slate-800/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all resize-none"
                                        placeholder="E.g. Teaching, Event Coordination, First Aid..."
                                        rows="6"
                                        value={profile.skills}
                                        onChange={(e) => setProfile({ ...profile, skills: e.target.value })}
                                    />
                                </div>
                            )}
                        </div>

                        <div className="md:col-span-2 flex justify-end pt-6 border-t border-white/10">
                            <button
                                type="submit"
                                disabled={saving}
                                className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-3.5 rounded-xl font-bold flex items-center gap-2 hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg shadow-indigo-500/30 disabled:opacity-70"
                            >
                                <Save className="w-5 h-5" />
                                {saving ? 'Saving Changes...' : 'Save Profile'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Profile;
