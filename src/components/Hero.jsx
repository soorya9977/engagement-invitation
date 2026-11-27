import { motion } from "framer-motion";

const nameVariants = {
  hidden: {
    opacity: 0,
    y: 60,
    scale: 0.94,
    filter: "blur(12px)",
    textShadow: "0 0 0px #e5c27a",
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    textShadow: "0 0 18px #e5c27a55",
    transition: {
      duration: 1.8,
      ease: "easeOut",
    },
  },
};

const textVariants = {
  hidden: {
    opacity: 0,
    y: 25,
    filter: "blur(5px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 1.3,
      ease: "easeOut",
    },
  },
};

function Hero({ language }) {
  return (
    <section className="hero-section">

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.7,
            },
          },
        }}
      >

        {/* Subtitle */}
        <motion.p
          className="subtitle"
          variants={textVariants}
        >
          {language.together}
        </motion.p>

        {/* Bride's Name */}
        <motion.h1
          className="couple-name"
          variants={nameVariants}
        >
          C.S. CHANDANA
        </motion.h1>

        {/* Heart Divider */}
        <motion.div
          className="heart-divider"
          initial={{
            opacity: 0,
            scale: 0.3,
            rotate: -30,
          }}
          whileInView={{
            opacity: 1,
            scale: 1,
            rotate: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 1.5,
            ease: "easeOut",
          }}
        >
          ❈ <span>♥</span> ❈
        </motion.div>

        {/* Groom's Name */}
        <motion.h1
          className="couple-name"
          variants={nameVariants}
        >
          M. MOHAN CHANDRA BABU
        </motion.h1>

        {/* Invitation Message */}
        <motion.p
          className="hero-description"
          variants={textVariants}
        >
          {language.invite}
        </motion.p>

      </motion.div>

    </section>
  );
}

export default Hero;