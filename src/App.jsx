import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Missions from './pages/Missions';
import Rockets from './pages/Rockets';
import Satellites from './pages/Satellites';
import Astronauts from './pages/Astronauts';

function App() {
  return (
    <div className="text-white font-sans scroll-smooth bg-black">
      <Navbar />

      <main>
        {/* Home Section - (Normal background with your text animation) */}
        <section id="home" className="bg-slate-900">
          <Home />
        </section>

        {/* Missions Section - Earth Parallax */}
        <section 
          id="missions" 
          className="relative bg-fixed bg-center bg-cover"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1920&auto=format&fit=crop')" }}
        >
          {/* Dark Overlay so text is readable */}
          <div className="absolute inset-0 bg-slate-900/85"></div>
          {/* Content */}
          <div className="relative z-10 pt-24 pb-10">
            <Missions />
          </div>
        </section>

        {/* Rockets Section - Rocket Launch Parallax */}
        <section 
          id="rockets" 
          className="relative bg-fixed bg-center bg-cover"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1517976487492-5750f3195933?q=80&w=1920&auto=format&fit=crop')" }}
        >
          <div className="absolute inset-0 bg-black/80"></div>
          <div className="relative z-10 pt-24 pb-10">
            <Rockets />
          </div>
        </section>

        {/* Satellites Section - Orbit Parallax */}
        <section 
          id="satellites" 
          className="relative bg-fixed bg-center bg-cover"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=1920&auto=format&fit=crop')" }}
        >
          <div className="absolute inset-0 bg-slate-900/85"></div>
          <div className="relative z-10 pt-24 pb-10">
            <Satellites />
          </div>
        </section>

        {/* Astronauts Section - Spacewalk Parallax */}
        <section 
          id="astronauts" 
          className="relative bg-fixed bg-center bg-cover"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?q=80&w=1920&auto=format&fit=crop')" }}
        >
          <div className="absolute inset-0 bg-black/80"></div>
          <div className="relative z-10 pt-24 pb-10">
            <Astronauts />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;