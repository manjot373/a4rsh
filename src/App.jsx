import { useState, useEffect } from 'react'
import './App.css'
import Hero from './components/Hero.jsx';
import Preloader from './components/Preloader.jsx';
import Tracks from './components/Tracks.jsx';
import About from './components/About.jsx';
import Marquee from './components/Marquee.jsx';
import Inquiry from './components/Inquiry.jsx';

function App() {
  const [loading, setLoading] = useState(true);

  // hide preloader after 3 seconds
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 3000);
    return () => clearTimeout(timer);
  }, []);

   // Disable scroll while loading
  useEffect(() => {
    if (loading) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [loading]);

  return (
    <>
      {loading && <Preloader />}  {/* show preloader if loading */}
      {!loading && (
        <>
        <Marquee />
        <Hero />
        <Tracks />
        <About />
        <Inquiry />
        </>
      )}
    </>
  )
}

export default App;
