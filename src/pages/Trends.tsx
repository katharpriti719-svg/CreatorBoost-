import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { TrendingUp, Flame, Play, Clock, Share2, ArrowUpRight, Users, RefreshCw, Wand2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { generateTrends } from '../lib/gemini';
import { db } from '../firebase';
import { collection, query, orderBy, limit, onSnapshot, addDoc } from 'firebase/firestore';
import { cn, formatDate } from '../lib/utils';
import { Generation } from '../types';

export default function Trends() {
  const { user, profile } = useAuth();
  const [loading, setLoading] = useState(false);
  const [trends, setTrends] = useState<{ audio: any[], hooks: any[] } | null>(null);

  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, 'users', user.uid, 'generations'),
      orderBy('createdAt', 'desc'),
      limit(10)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const latest = snapshot.docs.find(d => d.data().type === 'trends');
      if (latest) {
        setTrends(latest.data().output);
      } else {
        // Default mock data if no AI trends yet
        setTrends({
          audio: [
            { title: 'Baarishein (Remix)', plays: '1.2M', growth: '+45%', tag: 'Slowed + Reverb' },
            { title: 'Tum Tum Step', plays: '800k', growth: '+20%', tag: 'Dance' },
            { title: 'Elevated (Hinglish)', plays: '2.5M', growth: '+85%', tag: 'Motivational' },
            { title: 'The Office Intro Remix', plays: '400k', growth: '+15%', tag: 'Comedy' },
          ],
          hooks: [
            { hook: '"Stop doing [common mistake] if you want [result]"', uses: '50k+', category: 'Educational' },
            { hook: '"My parents thought I was [X], but actually I am [Y]"', uses: '120k+', category: 'Relatable' },
            { hook: '"3 things you didn\'t know about [Indian City]"', uses: '30k+', category: 'Local/Travel' },
          ]
        });
      }
    });

    return () => unsubscribe();
  }, [user]);

  const handleRefresh = async () => {
    if (!user || loading) return;
    setLoading(true);
    try {
      const output = await generateTrends(profile?.niche || 'Instagram Creator');
      
      await addDoc(collection(db, 'users', user.uid, 'generations'), {
        userId: user.uid,
        type: 'trends',
        input: { niche: profile?.niche },
        output,
        createdAt: new Date().toISOString(),
      });
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-orange/20 text-brand-orange text-[10px] font-black uppercase tracking-widest mb-4">
            <Flame className="w-3 h-3" /> Updated Live
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-2 uppercase tracking-tight">Trends <span className="text-brand-purple">Radar</span></h1>
          <p className="text-gray-400 max-w-xl font-sans">AI-powered scan of viral Indian accounts. Don't post until you check this.</p>
        </div>
        <button 
          onClick={handleRefresh}
          disabled={loading}
          className="px-6 py-3 glass rounded-xl font-bold text-sm uppercase tracking-tight hover:bg-white/10 transition-all flex items-center gap-2"
        >
          {loading ? "Scanning..." : "Refetch Viral Trends"}
          <RefreshCw className={cn("w-4 h-4", loading && "animate-spin")} />
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Trending Audio */}
        <section className="space-y-6">
          <h2 className="text-xl font-display font-bold flex items-center gap-2 uppercase tracking-tight">
            <Play className="w-5 h-5 text-brand-purple" />
            Trending Audio (India)
          </h2>
          <div className="space-y-4">
            {trends?.audio.map((a, i) => (
              <motion.div 
                key={a.title + i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-3xl glass hover:bg-white/[0.08] transition-all group flex items-center justify-between cursor-pointer"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-brand-purple transition-all">
                    <Play className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white group-hover:text-brand-purple transition-colors">{a.title}</h4>
                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">{a.tag}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-display font-black text-white">{a.plays}</div>
                  <div className="text-[10px] font-bold text-green-500 uppercase flex items-center justify-end gap-1">
                    {a.growth} <ArrowUpRight className="w-3 h-3" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Viral Hooks */}
        <section className="space-y-6">
          <h2 className="text-xl font-display font-bold flex items-center gap-2 uppercase tracking-tight">
            <Share2 className="w-5 h-5 text-brand-orange" />
            High-Retention Hooks
          </h2>
          <div className="space-y-4">
            {trends?.hooks.map((h, i) => (
              <motion.div 
                key={h.hook + i}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-3xl glass border-l-4 border-l-brand-orange hover:bg-white/[0.08] transition-all group cursor-pointer"
              >
                <p className="text-lg italic font-sans text-gray-200 mb-3 leading-relaxed">
                  {h.hook}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase tracking-widest text-brand-orange">{h.category}</span>
                  <div className="flex items-center gap-2 text-xs font-bold text-gray-500 uppercase tracking-tighter">
                    <Users className="w-3 h-3" /> {h.uses}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </div>

       {/* Time-Sensitive Trend */}
       <div className="p-10 rounded-[3rem] bg-linear-to-br from-brand-purple to-brand-orange/20 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity rotate-12">
            <Clock className="w-48 h-48" />
          </div>
          <div className="max-w-2xl relative z-10">
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/60 mb-4 block">Experimental Strategy</span>
            <h3 className="text-3xl font-display font-black text-white mb-6 uppercase leading-none">The 'Zero Cut' <br />Storytelling Effect</h3>
            <p className="text-white/80 mb-8 font-medium leading-relaxed">
              Creator data suggests that 60-second long-form talking head reels with NO cuts (only zoom-ins) are seeing 3x higher retention right now. Indian audiences are craving "Authenticity over Aesthetic". Try it this week!
            </p>
            <button className="px-8 py-4 bg-white text-black rounded-2xl font-bold uppercase tracking-tight hover:scale-105 transition-all">
              Learn Strategy
            </button>
          </div>
       </div>
    </div>
  );
}
