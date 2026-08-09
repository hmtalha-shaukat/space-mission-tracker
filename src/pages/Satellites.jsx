import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

// Aapki 4 local tasweerein
import img1 from '../assets/image1.avif';
import img2 from '../assets/image2.avif';
import img3 from '../assets/image3.avif';
import img4 from '../assets/image4.jpg';

const Satellites = () => {
  const [satellites, setSatellites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSatellites = async () => {
      try {
        const response = await fetch('https://api.spacexdata.com/v4/starlink');
        if (!response.ok) throw new Error("HTTP error");
        const data = await response.json();
        
        // API se aane wale pehle 4 satellites ko aapki local images assign kar rahay hain
        const apiData = data.slice(0, 4).map((sat, idx) => {
          const images = [img1, img2, img3, img4];
          return { ...sat, customImage: images[idx % 4] };
        });
        
        setSatellites(apiData);
        setLoading(false);
      } catch (err) {
        console.error("Fetch failed", err);
        const mockSatellites = [
          { id: "sat1", version: "v1.0", customImage: img1, spaceTrack: { OBJECT_NAME: "STARLINK-1007", LAUNCH_DATE: "2019-11-11", SITE: "CCAFS SLC 40", DECAY_DATE: null } },
          { id: "sat2", version: "v1.0", customImage: img2, spaceTrack: { OBJECT_NAME: "STARLINK-1008", LAUNCH_DATE: "2019-11-11", SITE: "CCAFS SLC 40", DECAY_DATE: null } },
          { id: "sat3", version: "v0.9", customImage: img3, spaceTrack: { OBJECT_NAME: "STARLINK-31", LAUNCH_DATE: "2018-02-22", SITE: "VAFB SLC 4E", DECAY_DATE: "2020-08-01" } },
          { id: "sat4", version: "v1.5", customImage: img4, spaceTrack: { OBJECT_NAME: "STARLINK-3001", LAUNCH_DATE: "2021-09-14", SITE: "VAFB SLC 4E", DECAY_DATE: null } }
        ];
        setSatellites(mockSatellites);
        setError("SpaceX server connection failed. Showing backup satellite data.");
        setLoading(false);
      }
    };
    fetchSatellites();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 perspective-1000">
      <motion.h1 
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
        className="text-4xl md:text-5xl font-extrabold mb-16 text-center text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-emerald-500"
      >
        Starlink Satellites
      </motion.h1>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="text-xl text-teal-400 animate-pulse">
            Connecting to satellites in orbit... 📡
          </div>
        </div>
      ) : (
        <>
          {error && (
            <div className="mb-8 p-4 bg-orange-500/20 border border-orange-500/50 rounded-lg text-orange-400 text-center">
              ⚠️ {error}
            </div>
          )}
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {satellites.map((sat, index) => (
              <motion.div 
                key={sat.id}
                // 3D Flip Animation: RotateY 90 degree se start ho kar 0 par aayega
                initial={{ opacity: 0, rotateY: 90, scale: 0.8 }}
                whileInView={{ opacity: 1, rotateY: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ 
                  duration: 0.8, 
                  delay: index * 0.2, // Har card thori der baad ghoome ga (Stagger effect)
                  type: "spring",
                  bounce: 0.3
                }}
                // Hover par halka sa Zero Gravity Float
                whileHover={{ y: -10, boxShadow: "0px 10px 30px rgba(20, 184, 166, 0.3)" }}
                
                className="bg-slate-800/80 border border-slate-700 rounded-2xl overflow-hidden transition-colors duration-300 flex flex-col backdrop-blur-sm group hover:border-teal-500/50"
                style={{ transformStyle: "preserve-3d" }}
              >
                <div className="h-48 overflow-hidden relative">
                  {/* Image ko slow zoom lagaya hai hover par */}
                  <img 
                    src={sat.customImage} 
                    alt="Starlink Satellite" 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out" 
                  />
                  <div className={`absolute top-3 right-3 px-3 py-1 text-xs rounded-full font-bold shadow-lg backdrop-blur-md ${sat.spaceTrack?.DECAY_DATE ? 'bg-red-500/90 text-white' : 'bg-teal-500/90 text-white'}`}>
                    {sat.spaceTrack?.DECAY_DATE ? 'DECAYED' : 'IN ORBIT'}
                  </div>
                </div>
                
                <div className="p-6 flex flex-col flex-grow">
                  <h2 className="text-2xl font-bold text-white mb-2 truncate group-hover:text-teal-400 transition-colors">
                    {sat.spaceTrack?.OBJECT_NAME || 'Unknown Satellite'}
                  </h2>
                  
                  <div className="inline-block bg-teal-900/40 border border-teal-500/30 rounded px-2 py-1 w-max mb-5">
                    <p className="text-teal-400 text-xs font-bold uppercase tracking-wider">
                      Version {sat.version || 'N/A'}
                    </p>
                  </div>
                  
                  <div className="space-y-3 text-sm text-gray-400 mt-auto bg-slate-900/50 p-4 rounded-xl border border-slate-700/50">
                    <div className="flex justify-between items-center border-b border-slate-700/50 pb-2">
                      <span className="text-gray-500 uppercase text-xs font-semibold">Launched</span>
                      <span className="font-medium text-gray-300">{sat.spaceTrack?.LAUNCH_DATE || 'Unknown'}</span>
                    </div>
                    <div className="flex flex-col pt-1">
                      <span className="text-gray-500 uppercase text-xs font-semibold mb-1">Launch Site</span>
                      <span className="font-medium text-gray-300 truncate">{sat.spaceTrack?.SITE || 'Unknown'}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Satellites;