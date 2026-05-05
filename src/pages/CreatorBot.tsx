import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../contexts/AuthContext';
import { chatWithCreatorBot } from '../lib/gemini';
import { db } from '../firebase';
import { collection, addDoc, query, orderBy, onSnapshot, limit } from 'firebase/firestore';
import { Bot, Send, User, Sparkles, Zap, Lock, ArrowRight } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { cn } from '../lib/utils';
import { useNavigate } from 'react-router-dom';

export default function CreatorBot() {
  const { user, profile } = useAuth();
  const navigate = useNavigate();
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const isPro = profile?.plan === 'pro';

  useEffect(() => {
    if (!user || !isPro) return;

    const q = query(
      collection(db, 'users', user.uid, 'chat'),
      orderBy('createdAt', 'asc'),
      limit(50)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const msgs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setMessages(msgs);
    });

    return () => unsubscribe();
  }, [user, isPro]);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !input.trim() || loading || !isPro) return;

    const userMsg = input.trim();
    setInput('');
    setLoading(true);

    try {
      // Save user message
      await addDoc(collection(db, 'users', user.uid, 'chat'), {
        userId: user.uid,
        role: 'user',
        content: userMsg,
        createdAt: new Date().toISOString(),
      });

      // Prepare history for Gemini
      const history = messages.map(m => ({
        role: m.role as 'user' | 'model',
        parts: [{ text: m.content }]
      }));

      const botResponse = await chatWithCreatorBot(history, userMsg);

      // Save bot response
      await addDoc(collection(db, 'users', user.uid, 'chat'), {
        userId: user.uid,
        role: 'model',
        content: botResponse,
        createdAt: new Date().toISOString(),
      });
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (!isPro) {
    return (
      <div className="h-[80vh] flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full glass p-10 rounded-[3rem] text-center space-y-6 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-4 opacity-5">
            <Bot className="w-48 h-48" />
          </div>
          <div className="w-20 h-20 bg-brand-orange/10 text-brand-orange rounded-3xl flex items-center justify-center mx-auto ring-1 ring-brand-orange/30">
            <Lock className="w-10 h-10" />
          </div>
          <h2 className="text-3xl font-display font-black uppercase tracking-tight">Pro Feature</h2>
          <p className="text-gray-400 font-sans leading-relaxed">
            CreatorBot is your 24/7 personal Instagram growth expert. Get personalized advice, audit your profile, and plan viral content.
          </p>
          <button 
            onClick={() => navigate('/#pricing')}
            className="w-full h-14 bg-linear-to-r from-brand-purple to-brand-orange text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            Upgrade to Pro <ArrowRight className="w-5 h-5" />
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-140px)] flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-linear-to-br from-brand-purple to-brand-orange rounded-2xl flex items-center justify-center">
            <Bot className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-display font-bold text-white uppercase tracking-tight">CreatorBot AI</h1>
            <div className="flex items-center gap-2 text-[10px] font-black tracking-widest text-green-500 uppercase">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" /> Online Growth Expert
            </div>
          </div>
        </div>
        <div className="hidden sm:flex p-1 bg-white/5 rounded-xl border border-white/10 text-[10px] font-black uppercase tracking-widest text-gray-500">
          <span className="px-3 py-1 bg-white/10 text-white rounded-lg">Powered by Gemini 3</span>
        </div>
      </header>

      {/* Chat Messages */}
      <div className="flex-grow glass rounded-[2.5rem] mb-6 p-6 overflow-y-auto space-y-6 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center p-12 space-y-6">
            <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center">
              <Bot className="w-10 h-10 text-gray-600" />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-display font-bold text-gray-300 uppercase">Start your first session</h3>
              <p className="text-sm text-gray-500 max-w-xs font-medium">Ask anything about Instagram growth, reels strategy, or monetization in India.</p>
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              {[
                "How to increase reach on Reels?",
                "Best time to post in India?",
                "Analyze my niche: Fitness"
              ].map(q => (
                <button 
                  key={q}
                  onClick={() => setInput(q)}
                  className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/5 rounded-xl text-xs font-bold text-gray-400 hover:text-white transition-all"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}

        <AnimatePresence>
          {messages.map((m) => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "flex items-start gap-4",
                m.role === 'user' ? "flex-row-reverse" : "flex-row"
              )}
            >
              <div className={cn(
                "w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-1",
                m.role === 'user' ? "bg-white/10" : "bg-brand-purple/20 text-brand-purple"
              )}>
                {m.role === 'user' ? <User className="w-4 h-4 text-gray-400" /> : <Bot className="w-4 h-4" />}
              </div>
              <div className={cn(
                "max-w-[80%] p-4 rounded-2xl text-sm font-medium leading-relaxed font-sans",
                m.role === 'user' ? "bg-white/10 text-white rounded-tr-none" : "bg-brand-purple/5 border border-brand-purple/10 text-gray-300 rounded-tl-none prose prose-invert prose-p:my-0 prose-pre:bg-black/20"
              )}>
                <ReactMarkdown>{m.content}</ReactMarkdown>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {loading && (
          <div className="flex items-start gap-4">
            <div className="w-8 h-8 rounded-lg bg-brand-purple/20 text-brand-purple flex items-center justify-center shrink-0 mt-1">
              <Bot className="w-4 h-4" />
            </div>
            <div className="p-4 rounded-2xl bg-brand-purple/5 border border-brand-purple/10 flex items-center gap-2">
              <div className="flex gap-1">
                <span className="w-1.5 h-1.5 bg-brand-purple rounded-full animate-bounce [animation-delay:-0.3s]" />
                <span className="w-1.5 h-1.5 bg-brand-purple rounded-full animate-bounce [animation-delay:-0.15s]" />
                <span className="w-1.5 h-1.5 bg-brand-purple rounded-full animate-bounce" />
              </div>
            </div>
          </div>
        )}
        <div ref={scrollRef} />
      </div>

      {/* Input Area */}
      <form onSubmit={handleSend} className="relative">
        <input 
          type="text"
          placeholder="Ask CreatorBot anything..."
          className="w-full h-16 bg-white/5 border border-white/10 rounded-[2rem] pl-6 pr-16 text-sm focus:border-brand-purple focus:ring-1 focus:ring-brand-purple/50 outline-hidden transition-all font-sans"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button 
          type="submit"
          disabled={!input.trim() || loading}
          className="absolute right-2 top-2 w-12 h-12 bg-white text-black rounded-full flex items-center justify-center hover:bg-gray-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed group"
        >
          <Send className="w-5 h-5 group-hover:scale-110 transition-transform" />
        </button>
      </form>
    </div>
  );
}
