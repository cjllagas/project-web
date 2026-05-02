import React, { useState, useEffect } from "react"; // Nag-add tayo ng useEffect
import { useNavigate } from "react-router-dom";
import { supabase } from "../supabaseClient"; // Siguraduhing tama ang path ng supabase client mo
import LoginForm from "../components/LoginForm";
import SignupForm from "../components/SignupForm";
import ForgotPassword from "../components/ForgotPassword";

// Assets
import EVL from "../assets/EVL.jpg";
import LVE from "../assets/LVE.jpg";
import Debut from "../assets/Debut.jpg";

function Home() {
  const [showAuth, setShowAuth] = useState(false);
  const [activeTab, setActiveTab] = useState('login');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();

  // --- AUTH LISTENER LOGIC ---
  // Ito ang bahala na i-kick out ang user sa kahit anong dashboard kapag nag-sign out
  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_OUT') {
        setShowAuth(false);
        navigate('/', { replace: true }); // I-force ang return sa Home
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  return (
    <div className="min-h-screen text-white font-sans bg-[#0a0a0a] selection:bg-yellow-500/30 scroll-smooth">
      
      {/* --- PREMIUM NAVBAR --- */}
      <nav className="flex items-center justify-between px-12 py-6 fixed top-0 w-full z-[100] bg-black/40 backdrop-blur-md border-b border-white/5">
        <div className="text-2xl font-black text-yellow-500 italic tracking-tighter cursor-pointer" onClick={() => setShowAuth(false)}>
          Faustino's
        </div>
        
        <div className="hidden md:flex gap-10 text-[11px] font-bold uppercase tracking-[0.2em] text-gray-300">
          <a href="#home" className="hover:text-yellow-500 transition-all">Home</a>
          <a href="#about" className="hover:text-yellow-500 transition-all">About Us</a>
          <a href="#celebrations" className="hover:text-yellow-500 transition-all uppercase text-[11px] font-bold tracking-[0.2em]">
            Event
          </a>
          {/* Kung logout na ang user, hindi na dapat ito basta-basta ma-click nang walang login */}
          <button 
            onClick={() => navigate('/ClientDashboard')} 
            className="hover:text-yellow-500 transition-all uppercase text-[11px] font-bold tracking-[0.2em]"
          >
            Packages
          </button>
        </div>

        <div className="flex gap-3">
          <button 
            onClick={() => { setShowAuth(true); setActiveTab('signup'); }} 
            className="text-[10px] font-black uppercase tracking-widest bg-[#D4AF37] text-white px-7 py-3 rounded-md hover:bg-white hover:text-black transition-all shadow-lg active:scale-95"
          >
            Sign Up
          </button>
          <button 
            onClick={() => { setShowAuth(true); setActiveTab('login'); }} 
            className="text-[10px] font-black uppercase tracking-widest bg-[#D4AF37] text-white px-7 py-3 rounded-md hover:bg-white hover:text-black transition-all shadow-lg active:scale-95"
          >
            Log In
          </button>
        </div>
      </nav>

      {!showAuth ? (
        <>
          {/* --- HERO SECTION --- */}
          <section id="home" className="relative h-screen flex flex-col items-center justify-center text-center px-6">
            <div className="absolute inset-0 z-0">
              <img src={EVL} alt="Hero" className="w-full h-full object-cover opacity-30" />
              <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-[#0a0a0a]/60 to-[#0a0a0a]" />
            </div>
            
            <div className="relative z-10 space-y-6">
              <h1 className="text-6xl md:text-8xl font-serif italic text-yellow-500 tracking-tight drop-shadow-2xl">
                Faustino's Event Place
              </h1>
              <p className="text-gray-300 text-sm md:text-lg max-w-2xl mx-auto leading-relaxed italic font-light tracking-wide">
                "Where timeless elegance meets modern sophistication for life's most cherished celebrations"
              </p>
            </div>
          </section>

          {/* --- ABOUT US SECTION --- */}
          <section id="about" className="py-24 px-12 bg-[#0d0d0d] relative overflow-hidden border-t border-white/5">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="rounded-3xl overflow-hidden shadow-2xl border border-white/5 transform hover:scale-[1.02] transition-transform duration-500">
                <img src={LVE} className="w-full h-[450px] object-cover" alt="Event Setup" />
              </div>
              
              <div className="space-y-8">
                <div className="space-y-4">
                  <h3 className="text-yellow-500 text-xs font-bold uppercase tracking-[0.4em] opacity-80">
                    Rustic charm with modern luxury.
                  </h3>
                  <h2 className="text-3xl md:text-4xl font-serif italic text-white leading-tight">
                    Where Every Detail Tells a Story.
                  </h2>
                  <p className="text-gray-400 text-sm leading-relaxed font-light max-w-md">
                    Faustino's Event Place is dedicated to providing a sophisticated backdrop for life's most precious milestones.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-10 pt-4">
                  <div className="flex items-center gap-4 group">
                    <span className="text-yellow-500 text-lg group-hover:scale-125 transition-transform">●</span>
                    <span className="text-[11px] font-black uppercase tracking-[0.2em] text-gray-200">500 Guest Capacity</span>
                  </div>
                  <div className="flex items-center gap-4 group">
                    <span className="text-yellow-500 text-lg group-hover:scale-125 transition-transform">●</span>
                    <span className="text-[11px] font-black uppercase tracking-[0.2em] text-gray-200">Full Catering</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* --- CELEBRATIONS SECTION --- */}
          <section id="celebrations" className="py-24 px-12 bg-[#0a0a0a] border-t border-white/5">
            <div className="text-center mb-16 space-y-2">
              <h2 className="text-4xl md:text-5xl font-serif italic text-yellow-500">Our Celebrations</h2>
              <p className="text-gray-500 text-[9px] font-bold uppercase tracking-[0.3em]">Events tailored just for you</p>
            </div>

            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
              {[EVL, LVE, Debut].map((img, index) => (
                <div key={index} className="group relative overflow-hidden rounded-xl aspect-[4/5] border border-white/5 shadow-2xl">
                  <img src={img} className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110" alt="Celebration" />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-all" />
                </div>
              ))}
            </div>
          </section>
        </>
      ) : (
        /* --- AUTH OVERLAY --- */
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-black/90 backdrop-blur-sm">
           <div className="absolute inset-0" onClick={() => setShowAuth(false)} />
           <div className="relative w-full max-w-md bg-[#111] p-10 rounded-2xl border border-white/10 shadow-2xl">
              <div className="flex justify-center gap-8 mb-8 border-b border-white/5 pb-4">
                 <button onClick={() => setActiveTab('login')} className={`text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'login' ? 'text-yellow-500 border-b border-yellow-500 pb-2' : 'text-gray-500'}`}>Log In</button>
                 <button onClick={() => setActiveTab('signup')} className={`text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'signup' ? 'text-yellow-500 border-b border-yellow-500 pb-2' : 'text-gray-500'}`}>Sign Up</button>
              </div>
              {activeTab === 'login' ? <LoginForm onForgotClick={() => setIsModalOpen(true)} /> : <SignupForm />}
              <button onClick={() => setShowAuth(false)} className="mt-8 w-full text-[9px] font-bold uppercase text-gray-600 hover:text-white transition-all text-center">Close</button>
           </div>
        </div>
      )}

      <ForgotPassword isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}

export default Home;