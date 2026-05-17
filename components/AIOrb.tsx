'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface AIOrbProps {
  isActive: boolean;
  isListening: boolean;
  isSpeaking: boolean;
}

export const AIOrb: React.FC<AIOrbProps> = ({
  isActive,
  isListening,
  isSpeaking,
}) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 20 - 10,
        y: (e.clientY / window.innerHeight) * 20 - 10,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="flex items-center justify-center">
      <motion.div
        className="absolute w-40 h-40 rounded-full border-2 border-neon-blue"
        animate={{
          boxShadow: isActive
            ? [
                '0 0 20px rgba(0, 217, 255, 0.5)',
                '0 0 40px rgba(0, 217, 255, 0.8)',
                '0 0 20px rgba(0, 217, 255, 0.5)',
              ]
            : 'none',
          scale: isListening ? [1, 1.05, 1] : 1,
        }}
        transition={{ duration: 2, repeat: isActive ? Infinity : 0 }}
      />

      <motion.div
        className="absolute w-32 h-32 rounded-full border border-neon-cyan"
        animate={{
          rotate: 360,
          opacity: isActive ? 1 : 0.3,
        }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
      />

      <motion.div
        className="relative w-24 h-24 rounded-full bg-gradient-to-br from-neon-blue to-neon-cyan"
        animate={{
          x: mousePosition.x,
          y: mousePosition.y,
          boxShadow: isSpeaking
            ? [
                '0 0 30px rgba(0, 217, 255, 0.8)',
                '0 0 60px rgba(0, 217, 255, 1)',
              ]
            : '0 0 20px rgba(0, 217, 255, 0.6)',
          scale: isSpeaking ? [1, 1.1, 1] : 1,
        }}
        transition={{ duration: isSpeaking ? 0.5 : 0.3 }}
      >
        <div className="absolute inset-2 rounded-full bg-gradient-to-br from-white/20 to-transparent" />

        <motion.div
          className="absolute top-1/2 left-1/2 w-2 h-2 rounded-full bg-white"
          animate={{
            scale: isActive ? [1, 1.5, 1] : 1,
            opacity: isActive ? [0.5, 1, 0.5] : 0.3,
          }}
          transition={{ duration: 1, repeat: Infinity }}
          style={{ transform: 'translate(-50%, -50%)' }}
        />
      </motion.div>
    </div>
  );
};
