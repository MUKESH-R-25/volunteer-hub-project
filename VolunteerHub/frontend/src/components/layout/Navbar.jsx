import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { LogOut, User, Home, Sparkles, ShieldCheck, Bell } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();

    const isAdmin = user?.roles?.includes('ROLE_ADMIN');
    const isOrganizer = user?.roles?.includes('ROLE_ORGANIZER');
    const isVolunteer = user?.roles?.includes('ROLE_VOLUNTEER');

    return (
        <nav className="sticky top-0 z-50 backdrop-blur-xl bg-slate-950/50 border-b border-white/10 shadow-lg">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex items-center">
                        <Link to="/" className="flex items-center space-x-2 group">
                            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/30 group-hover:shadow-indigo-500/50 transition-all duration-300 transform group-hover:-translate-y-0.5">
                                <Sparkles className="w-5 h-5 text-white" />
                            </div>
                            <span className="font-extrabold text-2xl bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400 tracking-tight">VolunteerHub</span>
                        </Link>
                    </div>

                    <div className="flex items-center space-x-1 sm:space-x-2">
                        {user ? (
                            <>
                                {isAdmin && (
                                    <Link to="/admin/dashboard" className="text-slate-300 hover:text-white px-3 py-2 rounded-lg text-sm font-semibold flex items-center transition-colors hover:bg-white/10">
                                        <ShieldCheck className="w-4 h-4 mr-1.5" /> Admin
                                    </Link>
                                )}

                                {isOrganizer && (
                                    <Link to="/organizer/dashboard" className="text-slate-300 hover:text-white px-3 py-2 rounded-lg text-sm font-semibold transition-colors hover:bg-white/10">Organizer</Link>
                                )}

                                {isVolunteer && (
                                    <Link to="/volunteer/dashboard" className="text-slate-300 hover:text-white px-3 py-2 rounded-lg text-sm font-semibold flex items-center transition-colors hover:bg-white/10">
                                        <Home className="w-4 h-4 mr-1.5" /> Dashboard
                                    </Link>
                                )}

                                <Link to="/discover" className="text-slate-300 hover:text-white px-3 py-2 rounded-lg text-sm font-semibold flex items-center transition-colors hover:bg-white/10" title="Explore Events">
                                    <Sparkles className="w-4 h-4 mr-1.5 text-indigo-400" /> Discover
                                </Link>

                                <Link to="/profile" className="text-slate-300 hover:text-white px-3 py-2 rounded-lg text-sm font-semibold flex items-center transition-colors hover:bg-white/10">
                                    <User className="w-4 h-4 mr-1.5 text-indigo-400" /> Profile
                                </Link>

                                <Link to="/notifications" className="text-slate-300 hover:text-white p-2 rounded-lg transition-colors hover:bg-white/10" title="Notifications">
                                    <Bell className="w-5 h-5" />
                                </Link>

                                <div className="flex items-center space-x-3 ml-2 sm:ml-4 border-l pl-4 border-white/10">
                                    <div className="hidden sm:flex flex-col text-right">
                                        <span className="text-sm font-bold text-white">{user.name}</span>
                                        <span className="text-xs text-indigo-400 font-semibold capitalize">{user.roles[0]?.replace('ROLE_', '').toLowerCase()}</span>
                                    </div>
                                    <button onClick={logout} className="p-2 text-slate-400 hover:text-red-400 rounded-full hover:bg-red-500/20 transition-colors shadow-sm bg-white/5" title="Log out">
                                        <LogOut className="w-5 h-5" />
                                    </button>
                                </div>
                            </>
                        ) : (
                            <div className="flex items-center space-x-3">
                                <Link to="/login" className="text-slate-300 hover:text-white font-bold px-4 py-2 transition-colors">Log in</Link>
                                <Link to="/register" className="bg-indigo-600/80 backdrop-blur-md border border-indigo-400/30 text-white hover:bg-indigo-500/80 px-5 py-2.5 rounded-xl font-bold shadow-[0_0_15px_rgba(99,102,241,0.5)] transition-all duration-300 transform hover:-translate-y-0.5">Start Volunteering</Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
