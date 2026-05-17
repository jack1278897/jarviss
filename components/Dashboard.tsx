'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { AIOrb } from './AIOrb';
import { VoiceButton } from './VoiceButton';
import { ChatInterface } from './ChatInterface';
import { LoadingAnimation } from './LoadingAnimation';
import { useJarvisStore } from '../lib/store';
import { WakeWordDetector } from '../lib/voice/wakeWordDetector';
import { SpeechRecognitionService } from '../lib/voice/speechRecognition';

export const Dashboard: React.FC = () => {
  const [isInitialized, setIsInitialized] = useState(false);
  const [wakeWordDetector] = useState(new WakeWordDetector());
  const [speechRecognition] = useState(new SpeechRecognitionService());
  const [lastMessage, setLastMessage] = useState('');

  const { isListening, isSpeaking, setListening, setSpeaking, addMessage } =
    useJarvisStore();

  useEffect(() => {
    const handleWakeWord = () => {
      setListening(true);
      speechRecognition.startListening(
        (transcript) => {
          setLastMessage(transcript);
        },
        () => {
          setListening(false);
          if (lastMessage) {
            addMessage({
              id: Date.now().toString(),
              role: 'user',
              content: lastMessage,
              timestamp: new Date(),
            });
          }
        }
      );
    };

    wakeWordDetector.startListening(handleWakeWord);
    setIsInitialized(true);

    return () => {
      wakeWordDetector.stopListening();
    };
  }, [lastMessage, addMessage, setListening, speechRecognition, wakeWordDetector]);

  if (!isInitialized) {
    return <LoadingAnimation />;
  }

  return (
    <div className="w-full h-screen bg-gradient-to-br from-slate-950 via-purple-900 to-slate-950 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-neon-blue/20"
            animate={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 15 + Math.random() * 10,
              repeat: Infinity,
              ease: 'linear',
            }}
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 w-full h-full grid grid-cols-1 lg:grid-cols-3 gap-6 p-6">
        <motion.div
          className="flex flex-col items-center justify-center rounded-2xl border border-neon-blue/20 bg-slate-900/30 backdrop-blur-md"
          animate={{
            boxShadow: isListening
              ? '0 0 40px rgba(0, 217, 255, 0.4)'
              : '0 0 20px rgba(0, 217, 255, 0.1)',
          }}
          transition={{ duration: 1 }}
        >
          <AIOrb
            isActive={isListening || isSpeaking}
            isListening={isListening}
            isSpeaking={isSpeaking}
          />
          <p className="mt-8 text-neon-blue text-sm font-mono">
            {isListening ? 'LISTENING...' : 'READY'}
          </p>
        </motion.div>

        <motion.div
          className="lg:col-span-1 rounded-2xl border border-neon-blue/20 bg-slate-900/30 backdrop-blur-md overflow-hidden"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <ChatInterface />
        </motion.div>

        <motion.div
          className="flex flex-col items-center justify-center gap-8 rounded-2xl border border-neon-blue/20 bg-slate-900/30 backdrop-blur-md p-6"
          animate={{
            boxShadow: isSpeaking
              ? '0 0 40px rgba(0, 217, 255, 0.4)'
              : '0 0 20px rgba(0, 217, 255, 0.1)',
          }}
          transition={{ duration: 1 }}
        >
          <VoiceButton
            isListening={isListening}
            isSpeaking={isSpeaking}
            onClick={() => setListening(!isListening)}
          />

          <div className="text-center space-y-2">
            <p className="text-neon-cyan font-mono text-xs">SYSTEM STATUS</p>
            <div className="space-y-1 text-slate-400 text-xs">
              <p>Voice: {isListening ? 'ON' : 'OFF'}</p>
              <p>Speaker: {isSpeaking ? 'ON' : 'OFF'}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
