import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useAuth } from '../contexts/AuthContext';
import { generateGrowthPlan } from '../lib/gemini';
import { db } from '../firebase';
import { collection, addDoc, query, orderBy, onSnapshot, limit } from 'firebase/firestore';
import { Calendar, Lock, ArrowRight, Target, CheckCircle2, Wand2, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';

export default function GrowthPlanner() {
  const { user, profile } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState<string | null>(null);
  const isPro = profile?.plan === 'pro';

  useEffect(() => {
    if (!user || !isPro) return;

    const q = query(
      collection(db, 'users', user.uid, 'generations'),
      orderBy('createdAt', 'desc'),
      limit(1)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const latest = snapshot.docs.find(d => d.data().type === 'growth_plan');
      if (latest) {
        setPlan(latest.data().output);
      }
    });

    return () => unsubscribe();
  }, [user, isPro]);

  const handleGenerate = async () => {
    if (!user || !isPro) return;
    setLoading(true);
    try {
      const output = await generateGrowthPlan(profile?.niche || 'Instagram Creator', profile?.followerCount || 0);
      setPlan(output);

      await addDoc(collection(db, 'users', user.uid, 'generations'), {
        userId: user.uid,
        type: 'growth_plan',
        input: { niche: profile?.niche, followerCount: profile?.followerCount },
        output,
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
            <Calendar className="w-48 h-48" />
          </div>
          <div className="w-20 h-20 bg-brand-orange/10 text-brand-orange rounded-3xl flex items-center justify-center mx-auto ring-1 ring-brand-orange/30">
            <Lock className="w-10 h-10" />
          </div>
          <h2 className="text-3xl font-display font-black uppercase tracking-tight">Growth Roadmap</h2>
          <p className="text-gray-400 font-sans leading-relaxed">
            Get a personalized 30-day roadmap to hit 10k followers. Detailed content themes, posting times, and engagement tasks.
          </p>
          <button 
            onClick={() => navigate('/#pricing')}
            className="w-full h-14 bg-linear-to-r from-brand-purple to-brand-orange text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            Unlock Roadmaps <ArrowRight className="w-5 h-5" />
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-purple/20 text-brand-purple text-[10px] font-black uppercase tracking-widest mb-4">
            <Target className="w-3 h-3" /> Personalized Strategy
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-2 uppercase tracking-tight">Growth <span className="text-brand-orange">Planner</span></h1>
          <p className="text-gray-400 max-w-xl font-sans">Your AI-generated 30-day roadmap to hitting 10k followers as a {profile?.niche} creator.</p>
        </div>
        <button 
          onClick={handleGenerate}
          disabled={loading}
          className="px-6 py-3 bg-white text-black rounded-xl font-bold text-sm uppercase tracking-tight hover:bg-gray-100 transition-all flex items-center gap-2"
        >
          {loading ? "Generating..." : plan ? "Regenerate Plan" : "Generate Roadmap"}
          {!loading && <Wand2 className="w-4 h-4" />}
        </button>
      </header>

      {plan ? (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-[3rem] p-10 font-sans prose prose-invert max-w-none prose-headings:font-display prose-headings:uppercase prose-headings:tracking-widest prose-li:text-gray-300"
        >
          <ReactMarkdown>{plan}</ReactMarkdown>
        </motion.div>
      ) : (
        <div className="h-64 border-2 border-dashed border-white/10 rounded-[3rem] flex flex-col items-center justify-center text-center p-8 text-gray-500">
          <Calendar className="w-12 h-12 opacity-10 mb-4" />
          <h3 className="font-display font-bold text-xl uppercase tracking-tight">No roadmap yet</h3>
          <p className="text-sm">Click the button above to generate your custom growth strategy.</p>
        </div>
      )}
    </div>
  );
}
