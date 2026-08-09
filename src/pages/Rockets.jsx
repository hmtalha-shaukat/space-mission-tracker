import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Rockets = () => {
  const [rockets, setRockets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRockets = async () => {
      try {
        const response = await fetch('https://api.spacexdata.com/v4/rockets');
        if (!response.ok) throw new Error("HTTP error");
        const data = await response.json();
        setRockets(data);
        setLoading(false);
      } catch (err) {
        console.error("Fetch failed", err);
        const mockRockets = [
          {
            id: "mock_1",
            name: "Falcon 9",
            active: true,
            description: "Falcon 9 is a two-stage rocket designed and manufactured by SpaceX for the reliable and safe transport of satellites and the Dragon spacecraft into orbit.",
            height: { meters: 70 },
            mass: { kg: 549054 },
            first_flight: "2010-06-04",
            cost_per_launch: 50000000,
            flickr_images: ["https://images.unsplash.com/photo-1517976487492-5750f3195933?q=80&w=800&auto=format&fit=crop"] 
          },
          {
            id: "mock_2",
            name: "Starship",
            active: false,
            description: "Starship and Super Heavy Rocket represent a fully reusable transportation system designed to carry both crew and cargo to Earth orbit, the Moon, Mars and beyond.",
            height: { meters: 120 },
            mass: { kg: 5000000 },
            first_flight: "2023-04-20",
            cost_per_launch: 7000000,
            flickr_images: ["https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?q=80&w=800&auto=format&fit=crop"] 
          }
        ];
        
        setRockets(mockRockets);
        setError("Original API failed to fetch. Showing Mock Data instead.");
        setLoading(false);
      }
    };
    fetchRockets();
  }, []);

  // Humne 2 alag alag high-quality fallback tasweerein rakh li hain
  const getFallbackImg = (rocketName) => {
    if (rocketName.includes("Falcon")) {
      return "https://images.unsplash.com/photo-1517976487492-5750f3195933?q=80&w=800&auto=format&fit=crop";
    }
    return "https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?q=80&w=800&auto=format&fit=crop";
  };

  return (
    <div className="max-w-7xl mx-auto px-4">
      <motion.h1 
        initial={{ opacity: 0, scale: 0.5 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, type: "spring", bounce: 0.5 }}
        className="text-4xl md:text-5xl font-extrabold mb-16 text-center text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-rose-600"
      >
        SpaceX Rockets
      </motion.h1>

      {loading ? (
        <div className="text-center text-rose-400 animate-pulse text-xl h-64 flex items-center justify-center">
          Igniting engines... 🚀
        </div>
      ) : (
        <>
          {error && (
            <div className="mb-8 p-4 bg-orange-500/20 border border-orange-500/50 rounded-lg text-orange-400 text-center">
              ⚠️ {error}
            </div>
          )}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {rockets.map((rocket, index) => {
              
              // Is rocket ke liye specific fallback image nikal li
              const safeImg = getFallbackImg(rocket.name);

              return (
                <motion.div 
                  key={rocket.id}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -200 : 200 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ 
                    type: "spring", 
                    stiffness: 120, 
                    damping: 10,    
                    mass: 1,        
                    delay: 0.1      
                  }}
                  className="bg-slate-800/80 border border-slate-700 rounded-3xl overflow-hidden hover:border-rose-500/50 transition-all duration-300 shadow-xl flex flex-col md:flex-row backdrop-blur-sm"
                >
                  <div className="md:w-2/5 h-64 md:h-auto overflow-hidden relative">
                    {/* Image tag mein safeImg use kiya hai */}
                    <img 
                      src={rocket.flickr_images && rocket.flickr_images.length > 0 ? rocket.flickr_images[0] : safeImg} 
                      alt={rocket.name} 
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                      onError={(e) => {
                        e.target.src = safeImg; // Agar fail ho toh wahi specific image lagaye
                      }}
                    />
                    <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold backdrop-blur-md ${rocket.active ? 'bg-green-500/80 text-white' : 'bg-red-500/80 text-white'}`}>
                      {rocket.active ? 'ACTIVE' : 'IN DEVELOPMENT'}
                    </div>
                  </div>
                  
                  <div className="p-6 md:w-3/5 flex flex-col justify-center">
                    <h2 className="text-3xl font-extrabold text-white mb-2">{rocket.name}</h2>
                    <p className="text-gray-400 text-sm mb-6 line-clamp-3 leading-relaxed">
                      {rocket.description}
                    </p>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-slate-900/50 p-3 rounded-xl border border-slate-700/50">
                        <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Height</p>
                        <p className="font-bold text-rose-400">{rocket.height.meters} m</p>
                      </div>
                      <div className="bg-slate-900/50 p-3 rounded-xl border border-slate-700/50">
                        <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Mass</p>
                        <p className="font-bold text-rose-400">{(rocket.mass.kg / 1000).toFixed(0)} t</p>
                      </div>
                      <div className="bg-slate-900/50 p-3 rounded-xl border border-slate-700/50 col-span-2">
                        <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Cost Per Launch</p>
                        <p className="font-bold text-rose-400">${(rocket.cost_per_launch / 1000000).toFixed(1)} Million</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
};

export default Rockets;