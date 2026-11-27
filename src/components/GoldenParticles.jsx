import React, { useMemo } from "react";
import "./GoldenParticles.css";

const GoldenParticles = () => {

  const particles = useMemo(() => {
    return Array.from({ length: 50 }).map((_, index) => ({
      id: index,
      left: `${Math.random() * 100}%`,
      duration: `${8 + Math.random() * 12}s`,
      delay: `${Math.random() * 10}s`,
      size: `${2 + Math.random() * 3}px`,
    }));
  }, []);

  return (
    <div className="particles-container">
      {particles.map((particle) => (
        <span
          key={particle.id}
          className="particle"
          style={{
            left: particle.left,
            animationDuration: particle.duration,
            animationDelay: particle.delay,
            width: particle.size,
            height: particle.size,
          }}
        />
      ))}
    </div>
  );
};

export default GoldenParticles;