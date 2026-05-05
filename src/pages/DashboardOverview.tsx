import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useAuth } from '../contexts/AuthContext';
import { 
  Users, 
  Zap, 
  MessageSquare, 
  Share2, 
  TrendingUp, 
  ArrowUpRight,
  Clock,
  Video,
  Lightbulb,
  Edit,
  Check
} from 'lucide-react';
import { db } from '../firebase';
import { collection, query, orderBy, limit, onSnapshot, doc, updateDoc } from 'firebase/firestore';
import { cn, formatDate } from '../lib/utils';
import { Generation } from '../types';

export default function DashboardOverview() {
  const { user, profile } = useAuth();
  const [history, setHistory] = useState<Generation[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [newFollowers, setNewFollowers] = useState(profile?.followerCount || 0);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!user) return;
    const q = query(
      collection(db, 'users', user.uid, 'generations'),
      orderBy('createdAt', 'desc'),
      limit(4)
    );
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setHistory(snapshot.docs.map(d => ({ id: d.id, ...d.data() } as Generation)));
    });
    return () => unsubscribe();
  }, [user]);

  const handleUpdateFollowers = async () => {
    if (!user) return;
    setIsSaving(true);
    try {
      await updateDoc(doc(db, 'users', user.uid), {
        followerCount: Number(newFollowers)
      });
      setIsEditing(false);
    } catch (e) {
      console.error(e);
    } finally {
      setIsSaving(false);
    }
  };

  const metrics = [
    { name: 'Followers', value: profile?.followerCount || '0', icon: Users, color: 'text-blue-500', trend: '+12%' },
    { name: 'Engagement %', value: '4.8%', icon: Zap, color: 'text-yellow-500', trend: '+0.5%' },
    { name: 'Best Post', value: '12k', icon: Share2, color: 'text-purple-500', trend: 'Views' },
    { name: 'DM Shares', value: '450', icon: MessageSquare, color: 'text-pink-500', trend: '+24' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-white mb-2 uppercase tracking-tight">Namaste, {profile?.displayName?.split(' ')[0] || 'Creator'}!</h1>
          <p className="text-gray-400">Your growth engine is running in high gear.</p>
        </div>
        <div className="flex gap-2">
           {isEditing ? (
             <div className="flex items-center gap-2 bg-white/5 p-1 rounded-xl border border-white/10">
                <input 
                  type="number"
                  className="bg-transparent border-none focus:ring-0 text-sm font-bold w-24 px-3"
                  value={newFollowers}
                  onChange={(e) => setNewFollowers(Number(e.target.value))}
                />
                <button 
                  onClick={handleUpdateFollowers}
                  disabled={isSaving}
                  className="p-2 bg-brand-purple rounded-lg text-white"
                >
                  <Check className="w-4 h-4" />
                </button>
             </div>
           ) : (
            <button 
              onClick={() => setIsEditing(true)}
              className="flex items-center gap-2 px-4 py-2 border border-white/10 hover:bg-white/5 rounded-xl text-xs font-bold uppercase tracking-widest text-gray-400 transition-all"
            >
              <Edit className="w-4 h-4" /> Update Stats
            </button>
           )}
        </div>
      </header>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((m, i) => (
          <motion.div 
            key={m.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-6 rounded-[2rem] glass hover:border-white/20 transition-all group"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={cn("p-3 rounded-2xl bg-white/5", m.color)}>
                <m.icon className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold text-green-500 flex items-center gap-1">
                {m.trend} <ArrowUpRight className="w-3 h-3" />
              </span>
            </div>
            <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">{m.name}</p>
            <h3 className="text-3xl font-display font-bold mt-1">{m.value}</h3>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activity */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-display font-bold flex items-center gap-2 uppercase tracking-tight">
              <Clock className="w-5 h-5 text-brand-purple" />
              Recent Generations
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {history.length > 0 ? (
              history.map((gen, i) => (
                <motion.div 
                  key={gen.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="p-5 rounded-[2rem] glass border-l-4 border-l-brand-purple hover:bg-white/[0.05] transition-all cursor-pointer flex flex-col justify-between h-40"
                >
                  <div className="flex justify-between items-start">
                    <div className="p-2 bg-brand-purple/10 text-brand-purple rounded-lg">
                      {gen.type === 'script' ? <Video className="w-4 h-4" /> : gen.type === 'idea' ? <Lightbulb className="w-4 h-4" /> : <MessageSquare className="w-4 h-4" />}
                    </div>
                    <span className="text-[9px] font-bold text-gray-500 uppercase bg-white/5 px-2 py-1 rounded">{formatDate(gen.createdAt)}</span>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white line-clamp-2 mb-1">{gen.input.topic || gen.input.niche || 'Untitled Generation'}</h4>
                    <span className="text-[10px] font-black uppercase tracking-widest text-brand-purple">{gen.type}</span>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="col-span-full h-40 border-2 border-dashed border-white/5 rounded-[2rem] flex items-center justify-center text-gray-600 font-bold uppercase tracking-widest">
                No activity yet
              </div>
            )}
          </div>
        </div>

        {/* AI Insight Sidebar */}
        <div className="space-y-6">
          <h2 className="text-xl font-display font-bold flex items-center gap-2 uppercase tracking-tight">
             <div className="w-5 h-5 bg-linear-to-br from-brand-purple to-brand-orange rounded-sm flex items-center justify-center">
              <Zap className="w-3 h-3 text-white" />
            </div>
            Smart Suggestion
          </h2>
          <div className="p-8 rounded-[2.5rem] bg-linear-to-br from-brand-purple/20 to-brand-orange/10 border border-white/5 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <TrendingUp className="w-32 h-32" />
            </div>
            <p className="text-gray-300 italic mb-8 leading-relaxed relative z-10 text-sm">
              "Bhai, focus on your **{profile?.niche}** content this week. Your followers seem to enjoy educational carousels more than reels lately. Try a 'How-To' series to boost shares!"
            </p>
            <div className="space-y-3 relative z-10">
              <div className="flex justify-between items-center text-xs">
                <span className="text-gray-500 font-bold uppercase tracking-widest">Free Plan Usage</span>
                <span className="text-brand-purple font-black">{(profile?.usage?.scripts || 0) + (profile?.usage?.captions || 0)}/8</span>
              </div>
              <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-brand-purple transition-all duration-1000" 
                  style={{ width: `${Math.min(((profile?.usage?.scripts || 0) + (profile?.usage?.captions || 0)) / 8 * 100, 100)}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
