'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface VoiceButtonProps {
  isListening: boolean;
  isSpeaking: boolean;
  onClick: () => void;
}

export const VoiceButton: React.FC<VoiceButtonProps> = ({
  isListening,
  isSpeaking,
  onClick,
}) => {
  return (
    <motion.button
      onClick={onClick}
      className="relative w-16 h-16 rounded-full bg-gradient-to-br from-neon-blue to-neon-cyan flex items-center justify-center cursor-pointer border border-neon-blue"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      animate={{
        boxShadow: isListening || isSpeaking
          ? [
              '0 0 20px rgba(0, 217, 255, 0.8)',
              '0 0 40px rgba(0, 217, 255, 1)',
            ]
          : '0 0 10px rgba(0, 217, 255, 0.5)',
      }}
      transition={{ duration: 0.5, repeat: isListening ? Infinity : 0 }}
    >
      <motion.div
        className="absolute inset-0 rounded-full border-2 border-neon-cyan"
        animate={{
          scale: isListening ? [1, 1.3] : 1,
          opacity: isListening ? [0.5, 0] : 0,
        }}
        transition={{ duration: 0.8, repeat: isListening ? Infinity : 0 }}
      />

      <svg
        className="w-8 h-8 text-white relative z-10"
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M10 2a3 3 0 00-3 3v6a3 3 0 006 0V5a3 3 0 00-3-3z" />
        <path d="M5.5 13a3.5 3.5 0 01-.369-6.98 4 4 0 117.753 1.977A4.5 4.5 0 1113.5 13H11V9.413l1.293 1.293a1 1 0 001.414-1.414l-3-3a1 1 0 00-1.414 0l-3 3a1 1 0 001.414 1.414L9 9.414V13H5.5z" />
      </svg>

      {(isListening || isSpeaking) && (
        <motion.div
          className="absolute top-1 right-1 w-3 h-3 rounded-full bg-green-400"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 0.5, repeat: Infinity }}
        />
      )}
    </motion.button>
  );
};
