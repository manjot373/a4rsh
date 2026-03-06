import { motion } from "framer-motion";
import "../styles/Tracks.css";

export default function Tracks() {
  return (
    <section className="tracks">
      <h3 className="tracks-title">Music Tracks</h3>

      <div className="tracks-container">

    <div className="card">
      <motion.div 
      className="track-card img1"
      whileHover= {{ scale: 1.02 }}
      >
      </motion.div>
         <div className="track-card-text">
         <h3>Midnight Vibes</h3>
          <p>Chill Trap Beat</p>
          <button className="play-button">Play</button>
          </div>
      </div>
      
      <div className="card">
      <motion.div 
      className="track-card img2"
      whileHover= {{ scale: 1.02 }}
      >
      </motion.div>
        <div className="track-card-text">
         <h3>Midnight Vibes</h3>
          <p>Chill Trap Beat</p>
          <button className="play-button">Play</button>
          </div>
      </div>

      <div className="card">
      <motion.div 
      className="track-card img3"
      whileHover= {{ scale: 1.02 }}
      >
      </motion.div>
        <div className="track-card-text">
         <h3>Midnight Vibes</h3>
          <p>Chill Trap Beat</p>
          <button className="play-button">Play</button>
          </div>
      </div>

      <div className="card">
      <motion.div 
      className="track-card img4"
      whileHover= {{ scale: 1.02 }}
      >
      </motion.div>
        <div className="track-card-text">
         <h3>Midnight Vibes</h3>
          <p>Chill Trap Beat</p>
          <button className="play-button">Play</button>
          </div>
      </div>

      </div>
    </section>
  );
}

