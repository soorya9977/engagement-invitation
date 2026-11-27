import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

function Countdown({ language }) {
  const targetDate = new Date(
    "2026-11-29T11:00:00+05:30"
  ).getTime();

  const calculateTime = () => {
    const difference = targetDate - Date.now();

    if (difference <= 0) return null;

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / (1000 * 60)) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  };

  const [time, setTime] = useState(calculateTime);

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(calculateTime());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const countdownItems = [
    ["days", language.days],
    ["hours", language.hours],
    ["minutes", language.minutes],
    ["seconds", language.seconds],
  ];

  return (
    <section className="countdown-section">

      {/* Heading */}
      <motion.h2
        initial={{
          opacity: 0,
          y: 35,
          filter: "blur(8px)",
        }}
        whileInView={{
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
        }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        {language.countdown}
      </motion.h2>

      {time ? (

        <motion.div
          className="countdown-container"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.25,
              },
            },
          }}
        >

          {countdownItems.map(([key, label]) => (

            <motion.div
              className="countdown-box"
              key={key}
              variants={{
                hidden: {
                  opacity: 0,
                  y: 45,
                  scale: 0.85,
                  filter: "blur(8px)",
                },
                visible: {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  filter: "blur(0px)",
                  transition: {
                    duration: 1,
                    ease: "easeOut",
                  },
                },
              }}
              whileHover={{
                scale: 1.06,
                y: -6,
                boxShadow: "0 0 25px #e5c27a66",
                transition: { duration: 0.3 },
              }}
            >

              <AnimatePresence mode="popLayout">

                <motion.span
                  key={time[key]}
                  initial={{
                    opacity: 0,
                    y: 18,
                    filter: "blur(6px)",
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    filter: "blur(0px)",
                  }}
                  exit={{
                    opacity: 0,
                    y: -18,
                    filter: "blur(6px)",
                  }}
                  transition={{ duration: 0.4 }}
                >
                  {String(time[key]).padStart(2, "0")}
                </motion.span>

              </AnimatePresence>

              <p>{label}</p>

            </motion.div>

          ))}

        </motion.div>

      ) : (

        <motion.h3
          initial={{
            opacity: 0,
            scale: 0.7,
            filter: "blur(12px)",
          }}
          animate={{
            opacity: 1,
            scale: 1,
            filter: "blur(0px)",
            textShadow: [
              "0 0 5px #e5c27a",
              "0 0 25px #e5c27a",
              "0 0 5px #e5c27a",
            ],
          }}
          transition={{
            duration: 1.5,
            textShadow: {
              duration: 3,
              repeat: Infinity,
            },
          }}
        >
          {language.celebrationStarted}
        </motion.h3>

      )}

    </section>
  );
}

export default Countdown;