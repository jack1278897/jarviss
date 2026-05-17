'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { AIMessage } from '../lib/types';

interface MessageBubbleProps {
  message: AIMessage;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const isUser = message.role === 'user';

  return (
    <motion.div
      className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
    >
      <div
        className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg ${
          isUser
            ? 'bg-gradient-to-r from-neon-blue to-neon-cyan text-slate-900'
            : 'bg-slate-800/50 border border-neon-blue/30 text-white'
        }`}
      >
        <p className="text-sm leading-relaxed">{message.content}</p>
        <p className="text-xs mt-2 opacity-70">
          {message.timestamp.toLocaleTimeString()}
        </p>
      </div>
    </motion.div>
  );
};
