import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

function Location({ language }) {
  const address =
    "A1, 1st Cross, Plot No. 116, 117, Anuradha Bhavan, Moovender Nagar, Bagalur Road, Hosur, Tamil Nadu 635109";

  const mapLink =
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(address);

  return (
    <section className="location-section">

      <motion.div
        className="location-card"
        initial={{
          opacity: 0,
          y: 55,
          scale: 0.96,
          filter: "blur(8px)",
        }}
        whileInView={{
          opacity: 1,
          y: 0,
          scale: 1,
          filter: "blur(0px)",
        }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{
          duration: 1.4,
          ease: "easeOut",
        }}
      >

        {/* Animated Location Icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5, y: -20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 1.2,
            delay: 0.3,
          }}
        >
          <motion.div
            animate={{
              y: [0, -7, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <MapPin size={48} strokeWidth={1.3} />
          </motion.div>
        </motion.div>

        {/* Venue Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          {language.venue}
        </motion.h2>

        {/* Address */}
        <motion.p
          initial={{
            opacity: 0,
            y: 25,
            filter: "blur(5px)",
          }}
          whileInView={{
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
          }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.6 }}
        >
          A1, 1st Cross, Plot No. 116, 117,
          <br />
          Anuradha Bhavan, Moovender Nagar,
          <br />
          Bagalur Road, Hosur,
          <br />
          Tamil Nadu 635109
        </motion.p>

        {/* Google Maps Button */}
        <motion.a
          href={mapLink}
          target="_blank"
          rel="noopener noreferrer"
          className="map-button"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.9 }}
          whileHover={{
            scale: 1.06,
            boxShadow: "0 0 25px #e5c27a77",
          }}
          whileTap={{ scale: 0.95 }}
        >
          {language.directions}
        </motion.a>

      </motion.div>

    </section>
  );
}

export default Location;