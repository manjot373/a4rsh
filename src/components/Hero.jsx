import { motion, scale } from "framer-motion";
import "../styles/Hero.css";
import { FaInstagram, FaSnapchat, FaSoundcloud, FaSpotify, FaTiktok, FaYoutube } from "react-icons/fa";

export default function Hero() {
  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <motion.h1
            initial={{ opacity: 0, y: -80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="hero-title"
          >
            a4rsh
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="hero-subtitle"
          >
            Music Producer • Beat Maker • Sound Designer
          </motion.p>

          <motion.a
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.5, duration: 0.5 }}
            href="/"
            target="_blank"
            className="hero-btn"
          >
            Listen Now
          </motion.a>
        </div>

        <div
        className="social-icons"
        >
          <a href="/" target="_blank">
            <FaInstagram />
          </a>
          <a href="/" target="_blank">
            <FaYoutube />
          </a>
          <a href="/" target="_blank">
            <FaSnapchat />
          </a>
          <a href="/" target="_blank">
            <FaSpotify />
          </a>
          <a href="/" target="_blank">
            <FaSoundcloud />
          </a>
          <a href="/" target="_blank">
            <FaTiktok />
          </a>
        </div>
      </section>

    </>
  );
}
