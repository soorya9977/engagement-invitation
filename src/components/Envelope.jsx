import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

function Envelope({ onOpen, language }) {
  const [opened, setOpened] = useState(false);

  const handleOpen = () => {
    if (opened) return;

    setOpened(true);

    setTimeout(() => {
      onOpen();
    }, 2400);
  };

  return (
    <AnimatePresence>
      <motion.div
        className="envelope-screen"
        exit={{ opacity: 0 }}
        transition={{ duration: 0.8 }}
      >
        <motion.div
          className="invitation-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
        >
          <p className="invitation-subtitle">
            ✦ {language.subtitle} ✦
          </p>

          <h1 className="invitation-heading">
            {language.celebration}
          </h1>

          <div className="envelope-container">

            {/* Invitation card */}
            <motion.div
              className="invitation-card"
              initial={{ y: 25, opacity: 0 }}
              animate={
                opened
                  ? { y: -85, opacity: 1 }
                  : { y: 25, opacity: 0 }
              }
              transition={{
                duration: 1.1,
                delay: opened ? 0.7 : 0,
                ease: "easeOut",
              }}
            >
              <span>{language.welcome}</span>
              <h2>C ♥ M</h2>
              <p>{language.celebration}</p>
            </motion.div>

            {/* Envelope */}
            <div className="envelope">

              <div className="envelope-body"></div>

              {/* Opening flap */}
              <motion.div
                className="envelope-flap"
                initial={{ rotateX: 0 }}
                animate={
                  opened
                    ? { rotateX: 180 }
                    : { rotateX: 0 }
                }
                transition={{
                  duration: 0.9,
                  ease: "easeInOut",
                }}
              />

              {/* Golden seal */}
              <motion.div
                className="envelope-seal"
                animate={
                  opened
                    ? {
                        opacity: 0,
                        scale: 1.5,
                      }
                    : {
                        opacity: 1,
                        scale: 1,
                      }
                }
                transition={{ duration: 0.4 }}
              >
                C <span>♥</span> M
              </motion.div>

            </div>
          </div>

          <motion.p
            className="invitation-description"
            animate={opened ? { opacity: 0 } : { opacity: 1 }}
          >
            {language.invite}
          </motion.p>

          <motion.button
            className="open-button"
            onClick={handleOpen}
            disabled={opened}
            whileHover={!opened ? { scale: 1.05 } : {}}
            whileTap={!opened ? { scale: 0.95 } : {}}
          >
            {opened ? language.open + "..." : language.open}
          </motion.button>

          <p className="bottom-text">
            C.S. CHANDANA & M. MOHAN CHANDRA BABU
          </p>

        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default Envelope;