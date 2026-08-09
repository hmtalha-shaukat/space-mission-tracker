const Navbar = () => {
  return (
    // sticky aur top-0 se navbar hamesha screen ke top par rahega
    <nav className="bg-slate-900/80 backdrop-blur-md border-b border-slate-800 sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#home" className="text-2xl font-bold text-white tracking-widest">
          SPACE<span className="text-blue-500">TRACKER</span>
        </a>
        
        <div className="space-x-6 text-sm font-medium hidden md:block">
          <a href="#missions" className="text-gray-300 hover:text-white transition-colors">Missions</a>
          <a href="#rockets" className="text-gray-300 hover:text-white transition-colors">Rockets</a>
          <a href="#satellites" className="text-gray-300 hover:text-white transition-colors">Satellites</a>
          <a href="#astronauts" className="text-gray-300 hover:text-white transition-colors">Astronauts</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;