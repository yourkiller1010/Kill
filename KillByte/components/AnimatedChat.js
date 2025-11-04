'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Typewriter from 'typewriter-effect';

const messages = [
  { user: false, text: "I need help. I want to run a load test on example.com" },
  { user: false, text: "Hello. Specify the time and capacity, we will do everything for you." },
  { user: true, text: "1800 seconds and the highest testing volume" },
  { user: false, text: "Load test run successfully. Go to the <a href='/panel' class='text-blue-400 underline'>control panel</a> to monitor." },
];

export default function AnimatedChat() {
  const [chat, setChat] = useState([]);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (current < messages.length) {
      const timer = setTimeout(() => {
        setChat(prev => [...prev, messages[current]]);
        setCurrent(prev => prev + 1);
      }, current === 0 ? 1000 : current === 2 ? 2000 : 3000);
      return () => clearTimeout(timer);
    }
  }, [current]);

  return (
    <div className="glass rounded-2xl p-8 max-w-2xl mx-auto relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-purple-600/10" />
      <div className="relative space-y-6 max-h-96 overflow-y-auto scrollbar-thin">
        {chat.map((msg, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.3 }}
            className={`flex ${msg.user ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-xs px-5 py-3 rounded-2xl ${msg.user ? 'bg-blue-600 text-white' : 'glass text-white'}`}>
              {msg.user ? (
                <p>{msg.text}</p>
              ) : (
                <div dangerouslySetInnerHTML={{ __html: msg.text }} />
              )}
            </div>
          </motion.div>
        ))}
        {current < messages.length && !messages[current].user && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-start"
          >
            <div className="glass px-5 py-3 rounded-2xl">
              <Typewriter
                options={{ delay: 50 }}
                onInit={(typewriter) => {
                  typewriter.typeString(messages[current].text).start();
                }}
              />
            </div>
          </motion.div>
        )}
      </div>
      <div className="mt-6 p-4 glass rounded-xl">
        <div className="grid grid-cols-3 gap-4 text-sm">
          <div><span className="text-gray-400">Resource:</span> <span className="text-white">example.com/</span></div>
          <div><span className="text-gray-400">Time:</span> <span className="text-white">1800 s</span></div>
          <div><span className="text-gray-400">Country:</span> <span className="text-white">USA</span></div>
        </div>
      </div>
    </div>
  );
}