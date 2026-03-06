import { motion } from "framer-motion";
import "../styles/About.css";

export default function About() {
  return (

    <section className="about-section">

      <motion.div className="about-content"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
      >
         <h2>About Me</h2>
        <p>
          I am a music producer, beat maker, and sound designer. My passion is
          creating unique sounds and immersive beats that take listeners on a
          journey. I specialize in Trap, Synthwave, Lo-Fi, and EDM genres.
        </p>

        <p>
          With years of experience in music production, I collaborate with
          artists and labels worldwide, delivering high-quality tracks for
          albums, streaming, and performances.
        </p>
    </motion.div>

    </section>


  )
}