'use client';
import { motion } from 'framer-motion';

export default function FloatingBubbles() {
  const bubbles = Array.from({ length: 12 });

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      {bubbles.map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-32 h-32 rounded-full opacity-10 bg-gradient-to-br from-blue-500 to-purple-600 blur-3xl"
          initial={{ x: Math.random() * window.innerWidth, y: -200 }}
          animate={{
            y: [null, window.innerHeight + 200],
            x: [null, Math.random() * 200 - 100],
          }}
          transition={{
            duration: 15 + Math.random() * 10,
            repeat: Infinity,
            ease: "linear",
            delay: Math.random() * 5,
          }}
        />
      ))}
    </div>
  );
}