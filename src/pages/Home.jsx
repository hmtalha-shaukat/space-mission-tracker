import { motion, useScroll, useTransform } from 'framer-motion';
import { useState } from 'react';

// Single letter component jo dono animations handle karega
const ScatteredLetter = ({ letter, index }) => {
  const { scrollY } = useScroll();
  
  // Lazy State Initialization: Yeh function bracket sirf 1 dafa mount hone par chalega
  const [randoms] = useState(() => ({
    scrollX: (Math.random() - 0.5) * 1000,
    scrollY: (Math.random() - 0.5) * 1000,
    scrollRotate: (Math.random() - 0.5) * 360,
    loadX: Math.random() * 400 - 200,
    loadY: Math.random() * 400 - 200,
    loadRotate: Math.random() * 90 - 45
  }));

  // Scroll Transforms (Ab humein 'if (!randoms)' likhne ki zaroorat nahi)
  const x = useTransform(scrollY, [0, 400], [0, randoms.scrollX]);
  const y = useTransform(scrollY, [0, 400], [0, randoms.scrollY]);
  const rotate = useTransform(scrollY, [0, 400], [0, randoms.scrollRotate]);
  const scrollOpacity = useTransform(scrollY, [0, 350], [1, 0]);

  return (
    // Bahar wala Wrapper: Sirf Scroll track karega
    <motion.span style={{ x, y, rotate, opacity: scrollOpacity, display: 'inline-block' }}>
      
      {/* Andar wala Wrapper: Sirf Load Animation track karega */}
      <motion.span
        initial={{ 
          opacity: 0, 
          x: randoms.loadX, 
          y: randoms.loadY,
          rotate: randoms.loadRotate
        }}
        animate={{ 
          opacity: 1, 
          x: 0, 
          y: 0,
          rotate: 0
        }}
        transition={{ 
          duration: 1.5, 
          delay: index * 0.1, // Har letter apni bari par aayega
          type: "spring",
          stiffness: 100
        }}
        className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 inline-block"
      >
        {letter === " " ? "\u00A0" : letter}
      </motion.span>
      
    </motion.span>
  );
};

const Home = () => {
  const word = "UNIVERSE".split("");

  return (
    <div className="relative flex flex-col items-center justify-center py-32 md:py-48 text-center px-6 overflow-hidden min-h-screen">
      
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-blue-600/20 rounded-full blur-[100px] -z-10"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] -z-10"></div>

      <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 text-white flex flex-col md:flex-row gap-4 items-center z-10">
        <span>Explore The</span> 
        <div className="flex">
          {word.map((letter, index) => (
            <ScatteredLetter key={index} letter={letter} index={index} />
          ))}
        </div>
      </h1>
      
      <motion.p 
        style={{
          opacity: useTransform(useScroll().scrollY, [0, 200], [1, 0]),
          y: useTransform(useScroll().scrollY, [0, 200], [0, 50])
        }}
        className="text-lg md:text-xl text-gray-400 max-w-2xl mb-10 leading-relaxed z-10"
      >
        Track real-time space missions, discover rockets, and stay updated with the latest news from across the galaxy. Scroll down to begin your journey.
      </motion.p>
      
      <motion.div 
        style={{
          opacity: useTransform(useScroll().scrollY, [0, 150], [1, 0])
        }}
        className="flex flex-col sm:flex-row gap-5 z-10"
      >
        <a 
          href="#missions" 
          className="px-8 py-3 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-all duration-300 shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_30px_rgba(37,99,235,0.6)]"
        >
          Explore Missions 🚀
        </a>
      </motion.div>
      
    </div>
  );
};

export default Home;