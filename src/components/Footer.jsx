const Footer = () => {
  return (
    // mt-auto ensures the footer pushes to the bottom of the screen
    <footer className="bg-slate-900 border-t border-slate-800 py-8 text-center mt-auto z-10 relative">
      <div className="container mx-auto px-6">
        <p className="text-gray-400 mb-2 font-medium">
          🚀 Space Mission Tracker - Developed with React & Tailwind
        </p>
        <p className="text-sm text-gray-600">
          Data provided by Spaceflight News API
        </p>
      </div>
    </footer>
  );
};

export default Footer;