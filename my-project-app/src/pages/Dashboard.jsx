import React, { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import { useNavigate } from "react-router-dom";
import { LogOut, ArrowRight, Search, Image as ImageIcon } from "lucide-react";

const ClientDashboard = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const eventPackages = [
    { 
      id: 1, 
      title: "Baptismal Package", 
      price: "₱1,500.00", 
      priceContext: "per person",
      details: "Four (4) Hours Use of Venue Elegant Design & Dining Set-Up with Overlays...",
      img: "/assets/baptismal.jpg" 
    },
    { 
      id: 2, 
      title: "Wedding Package", 
      price: "₱1,500.00", 
      priceContext: "per person",
      details: "Four (4) Hours Use of Venue Elegant Design & Dining Set-Up with Overlays...",
      img: "/assets/wedding.jpg" 
    },
    { 
      id: 3, 
      title: "Venue Rental", 
      price: "₱450.00", 
      priceContext: "per person",
      details: "Use Of Venue For (4) Four Hours Air Conditioning System",
      img: "/assets/venue_rental.jpg" 
    }
  ];

  useEffect(() => {
    // 1. Function para i-validate ang access at role
    const validateAccess = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      
      if (session) {
        const { data: profile } = await supabase
          .from('profiles') 
          .select('role')
          .eq('id', session.user.id)
          .single();

        // Security check: Kung admin, sipa pabalik sa admin dashboard
        if (profile?.role === 'admin') {
          setUser(null); // Siguraduhing null dito para hindi mag-logout button
          navigate("/AdminDashboard", { replace: true });
          return;
        }
        setUser(session.user);
      } else {
        setUser(null);
      }
      setLoading(false);
    };

    validateAccess();

    // 2. REAL-TIME SYNC: Nakikinig sa lahat ng logout/login events sa browser
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      console.log("Auth Event Triggered:", event);
      
      if (event === 'SIGNED_OUT') {
        setUser(null); // Dito natin papatayin yung "Logout" button agad
        setLoading(false);
      } else if (event === 'SIGNED_IN' || event === 'INITIAL_SESSION') {
        validateAccess(); // Re-run role check kung may nag-login
      }
    });

    return () => {
      if (subscription) subscription.unsubscribe();
    };
  }, [navigate]);

  const handleBooking = (type) => {
    if (!user) {
      alert("You need to log in.");
      navigate("/"); 
      return;
    }
    navigate("/book-now", { state: { selectedType: type } });
  };

  if (loading) return (
    <div className="min-h-screen bg-white flex items-center justify-center text-[#B8860B] font-bold">
      <div className="animate-pulse tracking-widest uppercase text-xs">Verifying Session...</div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white font-sans">
      
      {/* --- NAVBAR --- */}
      <nav className="bg-white border-b border-slate-100 px-8 py-6 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="text-2xl font-black text-black tracking-tighter cursor-pointer flex items-center gap-2" onClick={() => navigate("/")}>
            <div className="w-1 h-6 bg-[#B8860B]"></div> 
            FAUSTINO <span className="text-[#B8860B] italic">EVENTS</span>
          </div>
          
          <div className="flex items-center gap-8">
            {/* Conditional Rendering: Kung walang user, LOGIN button ang lalabas */}
            {user ? (
              <button 
                onClick={async () => { 
                  await supabase.auth.signOut();
                  setUser(null);
                }} 
                className="text-[10px] font-black text-slate-400 hover:text-black flex items-center gap-2 transition-all uppercase tracking-[0.2em]"
              >
                LOGOUT <LogOut size={14} />
              </button>
            ) : (
              <button onClick={() => navigate("/")} className="text-[11px] font-black text-white bg-black px-10 py-3 rounded-full hover:bg-zinc-800 transition-all tracking-widest shadow-xl shadow-black/10">
                LOGIN
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* --- MAIN CONTENT --- */}
      <main className="max-w-7xl mx-auto p-12 md:p-16">
        <header className="mb-16 flex flex-col md:flex-row justify-between items-end gap-10">
            <div>
               <h1 className="text-6xl font-black text-black uppercase tracking-tighter leading-none">OUR <br/><span className="text-[#B8860B]">PACKAGES</span></h1>
               <p className="text-slate-400 text-[10px] font-bold uppercase tracking-[0.4em] mt-6 italic">Exclusivity in Every Detail</p>
            </div>

            <div className="relative w-full md:w-80">
              <Search className="absolute left-4 top-3 text-slate-300" size={16} />
              <input 
                type="text" 
                placeholder="SEARCH..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-lg py-3 pl-11 pr-4 text-[10px] font-bold tracking-widest text-black focus:outline-none focus:border-black transition-all"
              />
            </div>
        </header>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {eventPackages
            .filter((pkg) => pkg.title.toLowerCase().includes(searchQuery.toLowerCase()))
            .map((pkg) => (
            <div key={pkg.id} className="bg-white rounded-[2rem] overflow-hidden hover:shadow-2xl transition-all border border-slate-100 group flex flex-col">
              <div className="h-80 bg-slate-50 relative overflow-hidden">
                 <img src={pkg.img} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt={pkg.title} />
                 <div className="absolute top-6 right-8 bg-black/40 p-3 rounded-full text-white">
                    <ImageIcon size={18} />
                 </div>
              </div>

              <div className="p-10 flex flex-col flex-1">
                <h3 className="text-2xl font-black text-black leading-tight uppercase tracking-tighter mb-4">{pkg.title}</h3>
                <p className="text-slate-500 text-[11px] leading-relaxed font-medium uppercase tracking-[0.05em] flex-1 mb-8">{pkg.details}</p>
                <div className="pt-8 border-t border-slate-50 flex items-center justify-between">
                    <div className="flex flex-col">
                        <span className="text-[#B8860B] font-black text-2xl tracking-tighter">{pkg.price}</span>
                        <span className="text-[9px] text-slate-400 uppercase font-black tracking-widest">{pkg.priceContext}</span>
                    </div>
                    <button onClick={() => handleBooking(pkg.title)} className="bg-black text-white hover:bg-zinc-800 text-[10px] font-black uppercase tracking-widest px-8 py-3.5 rounded-full flex items-center gap-2 transition-all active:scale-95 shadow-lg shadow-black/5">
                      VIEW DETAILS <ArrowRight size={16} />
                    </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default ClientDashboard;