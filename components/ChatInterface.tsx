'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useJarvisStore } from '../lib/store';
import { MessageBubble } from './MessageBubble';
import { AIMessage } from '../lib/types';
import { aiFactory } from '../lib/ai/factory';
import { SearchService } from '../lib/search/searchService';
import { TextToSpeechService } from '../lib/voice/textToSpeech';

export const ChatInterface: React.FC = () => {
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { messages, addMessage, currentProvider, setLoading, isLoading } =
    useJarvisStore();
  const [tts] = useState(new TextToSpeechService());
  const [searchService] = useState(new SearchService());

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: AIMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue,
      timestamp: new Date(),
    };

    addMessage(userMessage);
    setInputValue('');
    setLoading(true);

    try {
      const needsSearch =
        inputValue.toLowerCase().includes('search') ||
        inputValue.toLowerCase().includes('what') ||
        inputValue.toLowerCase().includes('latest') ||
        inputValue.toLowerCase().includes('news');

      let aiResponse = '';

      if (needsSearch) {
        const results = await searchService.search(inputValue);
        const searchContext = results
          .slice(0, 3)
          .map((r) => `${r.title}: ${r.snippet}`)
          .join('\n');

        const augmentedPrompt = `Based on these search results:\n${searchContext}\n\nAnswer the user's question: ${inputValue}`;
        aiResponse = await aiFactory.generateResponse(
          augmentedPrompt,
          currentProvider
        );
      } else {
        aiResponse = await aiFactory.generateResponse(
          inputValue,
          currentProvider
        );
      }

      const assistantMessage: AIMessage = {
        id: Date.now().toString(),
        role: 'assistant',
        content: aiResponse,
        timestamp: new Date(),
      };

      addMessage(assistantMessage);
      tts.speak(aiResponse);
    } catch (error) {
      console.error('Error:', error);
      const errorMessage: AIMessage = {
        id: Date.now().toString(),
        role: 'assistant',
        content:
          'Sorry, I encountered an error. Please check your API keys.',
        timestamp: new Date(),
      };
      addMessage(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        <AnimatePresence>
          {messages.map((message, index) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ delay: index * 0.05 }}
            >
              <MessageBubble message={message} />
            </motion.div>
          ))}
        </AnimatePresence>

        {isLoading && (
          <motion.div
            className="flex items-center space-x-2"
            animate={{ opacity: [0.5, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            <div className="w-2 h-2 rounded-full bg-neon-blue" />
            <div className="w-2 h-2 rounded-full bg-neon-cyan" />
            <div className="w-2 h-2 rounded-full bg-neon-purple" />
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <div className="p-6 border-t border-neon-blue/20">
        <div className="flex gap-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Ask me anything..."
            className="flex-1 px-4 py-3 rounded-lg bg-slate-800/50 border border-neon-blue/30 text-white placeholder-slate-400 focus:outline-none focus:border-neon-blue transition"
          />
          <motion.button
            onClick={handleSendMessage}
            disabled={isLoading}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 rounded-lg bg-gradient-to-r from-neon-blue to-neon-cyan text-slate-900 font-semibold cursor-pointer disabled:opacity-50"
          >
            Send
          </motion.button>
        </div>
      </div>
    </div>
  );
};
