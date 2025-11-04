'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import Typewriter from 'typewriter-effect';
import { Zap, Shield, Globe, BarChart3, Cpu, Lock, ChevronDown, Menu, X, Activity, ArrowRight, Check, AlertCircle, Clock, Server, Users, Gauge } from 'lucide-react';

// Floating Bubbles Component
function FloatingBubbles() {
  const bubbles = Array.from({ length: 20 });
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {bubbles.map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full opacity-5 bg-gradient-to-br from-blue-500 via-purple-600 to-pink-500 blur-3xl"
          style={{
            width: Math.random() * 300 + 100,
            height: Math.random() * 300 + 100,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -1000],
            x: [0, Math.random() * 200 - 100],
            scale: [1, 1.5, 0.8],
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

// Animated Chat Demo
function AnimatedChat() {
  const [messages, setMessages] = useState([]);
  const chatEndRef = useRef(null);

  const chatSequence = [
    { user: true, text: "I need help. I want to run a load test on example.com" },
    { user: false, text: "Hello. Specify the time of the load test and capacity, we will do everything for you." },
    { user: true, text: "1800 seconds and the highest testing volume" },
    { user: false, text: "Load test run successfully. In order to monitor the activity status and detailed information about the load test, go to the <a href='/panel' class='text-blue-400 underline'>control panel</a>." },
  ];

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index < chatSequence.length) {
        setMessages(prev => [...prev, chatSequence[index]]);
        index++;
      } else {
        clearInterval(timer);
      }
    }, index === 0 ? 1500 : index === 2 ? 2500 : 3500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      className="glass p-6 md:p-10 rounded-3xl max-w-4xl mx-auto relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-purple-600/10 to-transparent" />
      <div className="relative max-h-96 overflow-y-auto scrollbar-thin pr-4">
        {messages.map((msg, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            className={`flex ${msg.user ? 'justify-end' : 'justify-start'} mb-6`}
          >
            <div className={`max-w-xs md:max-w-md px-5 py-3 rounded-2xl ${msg.user ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white' : 'glass text-white'}`}>
              {msg.user ? (
                <p className="text-sm md:text-base">{msg.text}</p>
              ) : (
                <div className="text-sm md:text-base" dangerouslySetInnerHTML={{ __html: msg.text }} />
              )}
            </div>
          </motion.div>
        ))}
        {messages.length < chatSequence.length && !chatSequence[messages.length].user && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start mb-6">
            <div className="glass px-5 py-3 rounded-2xl">
              <Typewriter
                options={{ delay: 40, cursor: '_' }}
                onInit={(typewriter) => {
                  typewriter.typeString(chatSequence[messages.length].text).start();
                }}
              />
            </div>
          </motion.div>
        )}
        <div ref={chatEndRef} />
      </div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: messages.length === chatSequence.length ? 1 : 0, y: messages.length === chatSequence.length ? 0 : 20 }}
        className="mt-6 p-4 glass rounded-xl grid grid-cols-3 gap-4 text-xs md:text-sm"
      >
        <div><span className="text-gray-400">Resource:</span> <span className="text-white">example.com/</span></div>
        <div><span className="text-gray-400">Time:</span> <span className="text-white">1800 s</span></div>
        <div><span className="text-gray-400">Country:</span> <span className="text-white">United States</span></div>
      </motion.div>
    </motion.div>
  );
}

// Load Test Panel
function LoadTestPanel() {
  const [url, setUrl] = useState('');
  const [time, setTime] = useState('');
  const [concurrency, setConcurrency] = useState(3);
  const [running, setRunning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [logs, setLogs] = useState([]);

  const startTest = () => {
    if (!url || !time) return;
    setRunning(true);
    setProgress(0);
    setLogs([]);
    let elapsed = 0;
    const interval = setInterval(() => {
      elapsed += 10;
      const percent = Math.min((elapsed / (time * 1000)) * 100, 100);
      setProgress(percent);
      if (percent % 10 < 1) {
        setLogs(prev => [...prev, `→ ${Math.round(percent)}% - Sending ${concurrency * 1000} RPS...`]);
      }
      if (percent >= 100) {
        clearInterval(interval);
        setRunning(false);
        setLogs(prev => [...prev, "Test completed successfully!"]);
      }
    }, 100);
  };

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      className="glass p-8 md:p-12 rounded-3xl max-w-5xl mx-auto"
    >
      <h2 className="text-4xl md:text-5xl font-bold gradient-text text-center mb-10">Launch Your Storm</h2>
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div>
          <label className="block text-sm mb-2 text-gray-300">Target Resource</label>
          <input
            type="text"
            value={url}
            onChange={e => setUrl(e.target.value)}
            placeholder="https://example.com"
            className="w-full px-6 py-4 glass rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
          />
        </div>
        <div>
          <label className="block text-sm mb-2 text-gray-300">Duration (seconds)</label>
          <input
            type="number"
            value={time}
            onChange={e => setTime(e.target.value)}
            placeholder="1800"
            className="w-full px-6 py-4 glass rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
          />
        </div>
      </div>

      <div className="mb-8">
        <label className="block text-sm mb-3 text-gray-300">Concurrency Level: {concurrency}x</label>
        <input
          type="range"
          min="1"
          max="10"
          value={concurrency}
          onChange={e => setConcurrency(e.target.value)}
          className="w-full h-3 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
        />
        <div className="flex justify-between mt-2 text-xs text-gray-400">
          <span>Low</span>
          <span>Medium</span>
          <span>Extreme</span>
        </div>
      </div>

      {running && (
        <div className="mb-6">
          <div className="h-6 bg-gray-800 rounded-full overflow-hidden relative">
            <motion.div
              className="h-full bg-gradient-to-r from-green-400 via-blue-500 to-purple-600"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
            />
            <span className="absolute inset-0 flex items-center justify-center text-sm font-bold">{Math.round(progress)}%</span>
          </div>
        </div>
      )}

      <button
        onClick={startTest}
        disabled={running || !url || !time}
        className="w-full py-5 rounded-xl bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white font-bold text-lg disabled:opacity-50 animate-pulse-glow transition-all"
      >
        {running ? 'Storm in Progress...' : 'Unleash the Storm'}
      </button>

      <AnimatePresence>
        {logs.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-6 p-4 glass rounded-xl max-h-40 overflow-y-auto scrollbar-thin"
          >
            {logs.map((log, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-xs text-gray-300"
              >
                {log}
              </motion.p>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// Pricing Cards (Skeleton + Animated)
function PricingSection() {
  const plans = [
    { name: "Basic", price: "$49", requests: "1M", time: "3600s", color: "from-blue-500 to-cyan-500" },
    { name: "Pro", price: "$99", requests: "5M", time: "7200s", color: "from-purple-500 to-pink-500", popular: true },
    { name: "Enterprise", price: "$299", requests: "Unlimited", time: "Unlimited", color: "from-yellow-500 to-red-500" },
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-5xl md:text-6xl font-bold text-center mb-16 gradient-text"
        >
          Choose Your Power
        </motion.h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ y: 100, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: i * 0.2 }}
              whileHover={{ y: -10 }}
              className={`glass p-8 rounded-3xl relative overflow-hidden ${plan.popular ? 'ring-4 ring-yellow-400' : ''}`}
            >
              {plan.popular && (
                <div className="absolute top-0 right-0 bg-yellow-400 text-black px-4 py-1 rounded-bl-2xl text-sm font-bold">
                  MOST POPULAR
                </div>
              )}
              <h3 className="text-3xl font-bold mb-4">{plan.name}</h3>
              <p className={`text-5xl font-bold mb-6 bg-gradient-to-r ${plan.color} bg-clip-text text-transparent`}>
                {plan.price}<span className="text-xl">/mo</span>
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3"><Check className="text-green-400" /> {plan.requests} Requests</li>
                <li className="flex items-center gap-3"><Check className="text-green-400" /> {plan.time} Duration</li>
                <li className="flex items-center gap-3"><Check className="text-green-400" /> Layer 7 Attacks</li>
                <li className="flex items-center gap-3"><Check className="text-green-400" /> 24/7 Support</li>
              </ul>
              <button className="w-full py-4 rounded-xl bg-white text-black font-bold hover:bg-gray-200 transition-all">
                Get Started
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Steps Section
function StepsSection() {
  const steps = [
    { title: "Purchase Plan", desc: "Choose from Basic, Pro, or Enterprise", icon: Zap },
    { title: "Verify Resource", desc: "DNS, HTML, or LOA upload", icon: Shield },
    { title: "Set Parameters", desc: "Time, concurrency, method", icon: Gauge },
    { title: "Launch Test", desc: "Click 'Unleash' and monitor", icon: Activity },
    { title: "View Report", desc: "Real-time graphs & logs", icon: BarChart3 },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-transparent to-purple-900/20">
      <div className="container mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-5xl font-bold text-center mb-16 gradient-text"
        >
          How It Works
        </motion.h2>
        <div className="grid md:grid-cols-5 gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <step.icon className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">{step.title}</h3>
              <p className="text-sm text-gray-400">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// FAQ Section
function FAQSection() {
  const [open, setOpen] = useState(null);
  const faqs = [
    { q: "How long does activation take?", a: "5-10 minutes after payment confirmation." },
    { q: "Can I share my account?", a: "No. Each account is for single user only." },
    { q: "What is LOA?", a: "Letter of Authorization to test your own infrastructure." },
    { q: "Is this legal?", a: "Yes, only for authorized testing of your own systems." },
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-5xl font-bold text-center mb-16 gradient-text"
        >
          Frequently Asked
        </motion.h2>
        {faqs.map((faq, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="mb-4"
          >
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full text-left p-6 glass rounded-2xl flex justify-between items-center hover:bg-white/10 transition-all"
            >
              <span className="text-lg font-medium">{faq.q}</span>
              <ChevronDown className={`w-5 h-5 transition-transform ${open === i ? 'rotate-180' : ''}`} />
            </button>
            <AnimatePresence>
              {open === i && (
                <motion.p
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="px-6 pb-6 text-gray-300"
                >
                  {faq.a}
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

// Main Page Component
export default function Home() {
  const { scrollYProgress } = useScroll();
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.8]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <>
      <FloatingBubbles />
      <div className="min-h-screen relative overflow-hidden">

        {/* Hero */}
        <motion.section
          style={{ scale, opacity }}
          className="relative pt-32 pb-20 overflow-hidden"
        >
          <div className="container mx-auto px-6 text-center relative z-10">
            <motion.h1
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-6xl md:text-8xl font-bold mb-6 leading-tight"
            >
              <span className="block gradient-text">World Class</span>
              <span className="block text-white">Load Testing Service</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto mb-12"
            >
              Simulate millions of users. Test your limits. Stay unbreakable.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-6 justify-center"
            >
              <button className="px-12 py-5 rounded-full bg-white text-black font-bold text-lg animate-pulse-glow hover:scale-105 transition-all">
                Start Free Trial
              </button>
              <button className="px-12 py-5 rounded-full border-2 border-white text-white font-bold text-lg hover:bg-white hover:text-black transition-all">
                Watch Demo
              </button>
            </motion.div>
          </div>
        </motion.section>

        {/* Chat Demo */}
        <section className="py-20">
          <div className="container mx-auto px-6">
            <motion.h2
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-5xl font-bold text-center mb-16 gradient-text"
            >
              See It In Action
            </motion.h2>
            <AnimatedChat />
          </div>
        </section>

        {/* Load Test Panel */}
        <section className="py-20 bg-gradient-to-b from-transparent to-blue-900/20">
          <div className="container mx-auto px-6">
            <LoadTestPanel />
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-20">
          <div className="container mx-auto px-6">
            <motion.h2
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-5xl font-bold text-center mb-16 gradient-text"
            >
              Why Stormer?
            </motion.h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { icon: Zap, title: "10M+ RPS", desc: "Blazing fast attack simulation" },
                { icon: Shield, title: "Legal Only", desc: "DNS + LOA verification" },
                { icon: Globe, title: "50+ Locations", desc: "Global data centers" },
                { icon: BarChart3, title: "Live Analytics", desc: "Real-time graphs" },
                { icon: Cpu, title: "Layer 7", desc: "HTTP/2, TLS, WebSocket" },
                { icon: Lock, title: "Kill Switch", desc: "Stop instantly" },
              ].map((f, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="glass p-8 rounded-2xl text-center hover:scale-105 transition-all"
                >
                  <f.icon className="w-16 h-16 mx-auto mb-4 text-blue-400 animate-float" />
                  <h3 className="text-2xl font-bold mb-2">{f.title}</h3>
                  <p className="text-gray-400">{f.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <PricingSection />

        {/* Steps */}
        <StepsSection />

        {/* FAQ */}
        <FAQSection />

        {/* Footer */}
        <footer className="py-16 border-t border-white/10">
          <div className="container mx-auto px-6 text-center">
            <p className="text-gray-400 mb-4">© 2025 Stormer. All rights reserved.</p>
            <p className="text-xs text-gray-500">For authorized performance testing only. Misuse prohibited.</p>
          </div>
        </footer>
      </div>
    </>
  );
}