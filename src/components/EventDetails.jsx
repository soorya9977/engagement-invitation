import { motion } from "framer-motion";
import { CalendarDays, Clock, MapPin } from "lucide-react";

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 35,
    filter: "blur(8px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 1.2,
      ease: "easeOut",
    },
  },
};

function EventDetails({ language }) {
  return (
    <section className="event-section">

      <motion.div
        className="event-card"
        initial={{
          opacity: 0,
          y: 60,
          scale: 0.96,
          filter: "blur(10px)",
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
          staggerChildren: 0.3,
        }}
      >

        <motion.div
          className="ornament"
          variants={itemVariants}
        >
          ✦ ❈ ✦
        </motion.div>

        <motion.h2 variants={itemVariants}>
          {language.engagement}
        </motion.h2>

        <motion.div
          className="event-item"
          variants={itemVariants}
        >
          <CalendarDays />
          <p>{language.date}</p>
        </motion.div>

        <motion.div
          className="event-item"
          variants={itemVariants}
        >
          <Clock />
          <p>{language.time}</p>
        </motion.div>

        <motion.div
          className="event-item"
          variants={itemVariants}
        >
          <MapPin />
          <p>
            A1, 1st Cross, Plot No. 116, 117,
            <br />
            Anuradha Bhavan, Moovender Nagar,
            <br />
            Bagalur Road, Hosur,
            <br />
            Tamil Nadu 635109
          </p>
        </motion.div>

        <motion.div
          className="ornament"
          variants={itemVariants}
        >
          ✦ ❈ ✦
        </motion.div>

      </motion.div>

    </section>
  );
}

export default EventDetails;