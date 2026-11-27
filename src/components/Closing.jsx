import { motion } from "framer-motion";

const revealVariants = {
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
      duration: 1.3,
      ease: "easeOut",
    },
  },
};

function Closing({ language }) {
  return (
    <section className="closing-section">

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.45,
            },
          },
        }}
      >

        {/* Top Ornament */}
        <motion.div
          className="ornament"
          variants={revealVariants}
        >
          ✦ ❈ ✦
        </motion.div>

        {/* Closing Message */}
        <motion.h1 variants={revealVariants}>
          {language.closing}
        </motion.h1>

        {/* Invitation Message */}
        <motion.p variants={revealVariants}>
          {language.closingMessage}
        </motion.p>

        {/* Animated Heart */}
        <motion.div
          className="heart-divider"
          variants={revealVariants}
          animate={{
            scale: [1, 1.15, 1],
            textShadow: [
              "0 0 5px #e5c27a",
              "0 0 25px #e5c27a",
              "0 0 5px #e5c27a",
            ],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          ♥
        </motion.div>

        {/* Thank You */}
        <motion.h3 variants={revealVariants}>
          {language.thankyou}
        </motion.h3>

        {/* Couple Names */}
        <motion.h2
          variants={revealVariants}
          style={{
            textShadow: "0 0 18px #e5c27a55",
          }}
        >
          C.S. CHANDANA
          <span> & </span>
          M. MOHAN CHANDRA BABU
        </motion.h2>

        {/* Bottom Ornament */}
        <motion.div
          className="ornament"
          variants={revealVariants}
        >
          ✦ ❈ ✦
        </motion.div>

      </motion.div>

    </section>
  );
}

export default Closing;