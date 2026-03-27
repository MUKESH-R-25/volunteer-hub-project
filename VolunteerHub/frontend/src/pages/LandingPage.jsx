import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Globe, Users, Star } from 'lucide-react';

const LandingPage = () => {
    return (
        <div className="flex flex-col min-h-[90vh]">
            {/* Hero Section */}
            <div className="relative overflow-hidden mt-4 text-white">
                {/* Removed the background gradient box to let the global mesh gradient shine through */}
                {/* Kept padding and content structure */}

                <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 sm:py-32 lg:px-8 flex flex-col items-center text-center">
                    <div className="inline-flex items-center px-4 py-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm shadow-sm mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
                        <Star className="w-4 h-4 text-yellow-400 mr-2" />
                        <span className="text-sm font-semibold tracking-wide uppercase text-indigo-100">Join the Community of Changemakers</span>
                    </div>
                    <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-150">
                        Empower Your Community <br className="hidden md:block" /> with <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-300">VolunteerHub</span>
                    </h1>
                    <p className="mt-4 max-w-2xl text-xl text-indigo-100/90 leading-relaxed mb-10 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
                        Discover meaningful local events, track your impact, and seamlessly manage volunteers with our modern platform built for modern organizers.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-500">
                        <Link to="/register" className="inline-flex justify-center items-center px-8 py-4 text-base font-bold rounded-xl text-white bg-indigo-600/80 backdrop-blur-md border border-indigo-400/30 hover:bg-indigo-500/80 hover:scale-105 transition-all shadow-[0_0_30px_rgba(99,102,241,0.5)]">
                            Get Started
                            <ArrowRight className="ml-2 w-5 h-5" />
                        </Link>
                        <Link to="/login" className="inline-flex justify-center items-center px-8 py-4 text-base font-bold rounded-xl text-white bg-white/5 border border-white/10 hover:bg-white/10 transition-colors backdrop-blur-md">
                            Log In
                        </Link>
                    </div>
                </div>
            </div>

            {/* Features Section */}
            <div className="py-24 px-4 max-w-7xl mx-auto w-full relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="relative group bg-slate-900/40 backdrop-blur-xl border border-white/10 p-8 rounded-3xl shadow-2xl hover:-translate-y-2 transition-all duration-300 hover:shadow-pink-500/20 hover:bg-slate-900/60">
                        <div className="w-14 h-14 bg-gradient-to-br from-pink-500 to-rose-500 rounded-2xl flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(236,72,153,0.4)] group-hover:scale-110 transition-transform">
                            <Heart className="w-7 h-7 text-white" />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-3">Make an Impact</h3>
                        <p className="text-slate-300 leading-relaxed">Find local causes that resonate with your passions. From environmental cleanups to community tutoring, give your time where it matters.</p>
                    </div>

                    <div className="relative group bg-slate-900/40 backdrop-blur-xl border border-white/10 p-8 rounded-3xl shadow-2xl hover:-translate-y-2 transition-all duration-300 hover:shadow-indigo-500/20 hover:bg-slate-900/60">
                        <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-blue-500 rounded-2xl flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(99,102,241,0.4)] group-hover:scale-110 transition-transform">
                            <Globe className="w-7 h-7 text-white" />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-3">Seamless Organization</h3>
                        <p className="text-slate-300 leading-relaxed">For organizers: draft events in seconds, track attendees instantly, and gather valuable feedback all from a powerful dashboard.</p>
                    </div>

                    <div className="relative group bg-slate-900/40 backdrop-blur-xl border border-white/10 p-8 rounded-3xl shadow-2xl hover:-translate-y-2 transition-all duration-300 hover:shadow-emerald-500/20 hover:bg-slate-900/60">
                        <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(16,185,129,0.4)] group-hover:scale-110 transition-transform">
                            <Users className="w-7 h-7 text-white" />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-3">Grow Your Network</h3>
                        <p className="text-slate-300 leading-relaxed">Join a vibrant ecosystem of like-minded volunteers. Keep track of your past achievements and watch your positive community footprint grow.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LandingPage;
