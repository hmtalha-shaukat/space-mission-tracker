import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Astronauts = () => {
  const [astronauts, setAstronauts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAstronauts = async () => {
      try {
        const response = await fetch('https://lldev.thespacedevs.com/2.2.0/astronaut/?limit=8');
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        const data = await response.json();
        setAstronauts(data.results);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setError("Failed to load astronaut data. Please try again later.");
        setLoading(false);
      }
    };
    fetchAstronauts();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4">
      <motion.h1 
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, type: "spring", bounce: 0.4 }}
        className="text-4xl md:text-5xl font-extrabold mb-16 text-center text-transparent bg-clip-text bg-gradient-to-r from-orange-300 to-amber-500 drop-shadow-[0_0_15px_rgba(245,158,11,0.5)]"
      >
        Space Explorers
      </motion.h1>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="text-xl text-orange-400 animate-pulse font-medium tracking-wider">
            Establishing connection with ISS... 👨‍🚀
          </div>
        </div>
      ) : error ? (
        <div className="text-center text-red-500 text-xl bg-red-500/10 p-6 rounded-lg border border-red-500/30 backdrop-blur-md">
          ⚠️ {error}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {astronauts.map((astro, index) => (
            <motion.div 
              key={astro.id}
              // Card Earth ki taraf (neechay) se slight tilt hoke aayega
              initial={{ opacity: 0, y: 80, rotate: -5 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.15,
                type: "spring",
                bounce: 0.4
              }}
              // Hover karne par glow karega
              whileHover={{ scale: 1.05, boxShadow: "0px 0px 25px rgba(245, 158, 11, 0.4)" }}
              // Glassmorphism design: background white/5 aur backdrop blur
              className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-md transition-all duration-300 flex flex-col items-center text-center p-6 group"
            >
              
              {/* Astronaut ki tasweer jo lagataar float karti rahegi */}
              <motion.div 
                // Zero Gravity Floating Animation
                animate={{ y: [0, -12, 0] }}
                transition={{ 
                  duration: 4, 
                  repeat: Infinity, 
                  ease: "easeInOut",
                  // Har tasweer ka float thora alag time par start hoga taake natural lage
                  delay: index * 0.3 
                }}
                className="w-32 h-32 rounded-full overflow-hidden border-4 border-white/20 group-hover:border-orange-400 transition-colors duration-500 mb-6 shadow-[0_0_20px_rgba(0,0,0,0.5)] relative"
              >
                <img 
                  src={astro.profile_image || 'https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?q=80&w=400&auto=format&fit=crop'} 
                  alt={astro.name} 
                  className="w-full h-full object-cover"
                />
              </motion.div>
              
              <h2 className="text-xl font-bold text-white mb-1 drop-shadow-md">{astro.name}</h2>
              <p className="text-orange-300 text-sm font-bold tracking-widest mb-4 drop-shadow-sm uppercase">
                {astro.agency.abbrev}
              </p>
              
              <div className="w-full h-[1px] bg-white/10 mb-4"></div>

              <span className={`px-4 py-1.5 text-xs rounded-full font-extrabold uppercase tracking-wide shadow-lg mb-4 ${astro.status.name === 'Active' ? 'bg-green-500/30 text-green-300 border border-green-500/50' : 'bg-slate-700/50 text-gray-300 border border-slate-500/50'}`}>
                {astro.status.name}
              </span>
              
              {astro.wiki && (
                <a 
                  href={astro.wiki} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-sm font-semibold text-gray-300 hover:text-white bg-white/10 hover:bg-orange-500 px-5 py-2 rounded-full mt-auto transition-all duration-300 shadow-md"
                >
                  View File
                </a>
              )}
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Astronauts;