'use client';

import React from 'react';
import { motion } from 'framer-motion';

export const LoadingAnimation: React.FC = () => {
  return (
    <div className="w-full h-screen bg-gradient-to-br from-slate-950 via-purple-900 to-slate-950 flex items-center justify-center">
      <div className="text-center">
        <div className="relative w-32 h-32 mx-auto mb-8">
          {Array.from({ length: 3 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute inset-0 rounded-full border-2 border-neon-blue"
              animate={{ rotate: 360, scale: [0.8, 1.2] }}
              transition={{
                duration: 3 + i * 0.5,
                repeat: Infinity,
                ease: 'linear',
              }}
              style={{
                borderColor: `hsla(180, 100%, ${50 - i * 10}%, 0.3)`,
              }}
            />
          ))}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-neon-blue to-neon-cyan" />
          </div>
        </div>

        <h1 className="text-3xl font-bold text-neon-blue mb-2">JARVIS</h1>
        <p className="text-neon-cyan font-mono text-sm">
          Initializing AI Assistant...
        </p>
      </div>
    </div>
  );
};
