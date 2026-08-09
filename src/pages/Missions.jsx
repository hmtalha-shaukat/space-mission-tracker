import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Missions = () => {
  const [missions, setMissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMissions = async () => {
      try {
        const response = await fetch('https://api.spaceflightnewsapi.net/v4/articles/?limit=6');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setMissions(data.results);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching missions: ", err);
        setError(err.message);
        setLoading(false);
      }
    };

    fetchMissions();
  }, []);

  // Yeh logic decide karegi ke card kis taraf se aayega
  const getDirection = (index) => {
    if (index % 3 === 0) return { opacity: 0, x: -200, y: 0 }; // 1st, 4th: Left se
    if (index % 3 === 1) return { opacity: 0, x: 200, y: 0 };  // 2nd, 5th: Right se
    return { opacity: 0, x: 0, y: 200 };                       // 3rd, 6th: Bottom se
  };

  return (
    <div className="max-w-5xl mx-auto px-4">
      <motion.h1 
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-5xl font-extrabold mb-16 text-center text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500"
      >
        Latest Space Missions
      </motion.h1>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="text-xl text-blue-400 animate-pulse">
            Fetching transmission... 🛰️
          </div>
        </div>
      ) : error ? (
        <div className="text-center text-red-500 text-xl bg-red-500/10 p-6 rounded-lg border border-red-500/30">
          <p className="font-bold mb-2">Communication Failure!</p>
          <p>Error: {error}</p>
        </div>
      ) : (
        // Grid ki jagah Single Column flex lagaya hai
        <div className="flex flex-col gap-12">
          {missions.map((mission, index) => (
            <motion.div 
              key={mission.id}
              // getDirection function se animation direction aayegi
              initial={getDirection(index)}
              // Jab screen par aaye toh 0,0 position par aa jaye
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              // amount: 0.4 ka matlab hai jab card 40% screen par nazar aaye tab animation chale
              viewport={{ once: true, amount: 0.4 }}
              // Spring animation se ek smooth bounch effect aayega
              transition={{ duration: 0.8, type: "spring", bounce: 0.3 }}
              
              // Card ko responsive row (desktop) aur column (mobile) mein set kiya hai
              className="bg-slate-800/80 border border-slate-700 rounded-3xl overflow-hidden hover:border-blue-500/50 hover:shadow-[0_0_25px_rgba(59,130,246,0.2)] transition-all duration-300 flex flex-col md:flex-row backdrop-blur-sm group"
            >
              {/* Image Section - Row hone ki waja se width set ki hai */}
              <div className="md:w-2/5 h-64 md:h-auto overflow-hidden relative">
                <img 
                  src={mission.image_url} 
                  alt={mission.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop';
                  }}
                />
                <div className="absolute top-4 left-4 bg-blue-900/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-blue-300 shadow-lg">
                  {mission.news_site}
                </div>
              </div>
              
              {/* Content Section */}
              <div className="p-8 md:w-3/5 flex flex-col justify-center">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-sm text-gray-400 font-medium">
                    {new Date(mission.published_at).toLocaleDateString('en-US', {
                      year: 'numeric', month: 'long', day: 'numeric'
                    })}
                  </span>
                </div>
                
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors leading-tight">
                  {mission.title}
                </h2>
                
                <p className="text-gray-400 text-base mb-6 line-clamp-3 leading-relaxed">
                  {mission.summary}
                </p>
                
                <div className="mt-auto">
                  <a 
                    href={mission.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-blue-400 hover:text-white bg-blue-900/30 hover:bg-blue-600 px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300"
                  >
                    Read Full Report 
                    <span className="ml-2 transform group-hover:translate-x-1 transition-transform">→</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Missions;