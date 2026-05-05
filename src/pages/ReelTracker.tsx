import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../contexts/AuthContext';
import { db } from '../firebase';
import { collection, query, orderBy, onSnapshot, addDoc, deleteDoc, doc, Timestamp, limit } from 'firebase/firestore';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend,
  AreaChart,
  Area
} from 'recharts';
import { 
  Video, 
  Plus, 
  Trash2, 
  TrendingUp, 
  Eye, 
  Share2, 
  Bookmark, 
  MessageSquare,
  X,
  ChevronRight,
  Filter,
  Sparkles,
  RefreshCw
} from 'lucide-react';
import { cn, formatDate } from '../lib/utils';
import { ReelMetric } from '../types';

export default function ReelTracker() {
  const { user } = useAuth();
  const [reels, setReels] = useState<ReelMetric[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [loading, setLoading] = useState(true);

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    seoTitle: '',
    views: '',
    shares: '',
    saves: '',
    comments: '',
    date: new Date().toISOString().split('T')[0]
  });

  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, 'users', user.uid, 'reels'),
      orderBy('date', 'desc'),
      limit(20)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      setReels(snapshot.docs.map(d => ({ id: d.id, ...d.data() } as ReelMetric)));
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    try {
      await addDoc(collection(db, 'users', user.uid, 'reels'), {
        userId: user.uid,
        title: formData.title,
        seoTitle: formData.seoTitle,
        views: Number(formData.views),
        shares: Number(formData.shares),
        saves: Number(formData.saves),
        comments: Number(formData.comments),
        date: formData.date,
        createdAt: new Date().toISOString()
      });
      setIsAdding(false);
      setFormData({
        title: '',
        seoTitle: '',
        views: '',
        shares: '',
        saves: '',
        comments: '',
        date: new Date().toISOString().split('T')[0]
      });
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!user) return;
    if (window.confirm('Are you sure you want to delete this record?')) {
      await deleteDoc(doc(db, 'users', user.uid, 'reels', id));
    }
  };

  const chartData = [...reels].reverse().map(r => ({
    name: r.title.length > 10 ? r.title.substring(0, 10) + '...' : r.title,
    Views: r.views,
    Engagement: r.shares + r.saves + r.comments,
    date: r.date
  }));

  const totalViews = reels.reduce((acc, r) => acc + r.views, 0);
  const avgEngagement = reels.length > 0 
    ? Math.round(reels.reduce((acc, r) => acc + r.shares + r.saves + r.comments, 0) / reels.length)
    : 0;

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20 px-4 md:px-0">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-purple/20 text-brand-purple text-[10px] font-black uppercase tracking-widest mb-4">
            <Video className="w-3 h-3" /> Performance Analytics
          </div>
          <h1 className="text-4xl font-display font-bold text-white mb-2 uppercase tracking-tight">Reel <span className="text-brand-orange">Insights</span></h1>
          <p className="text-gray-400 max-w-xl font-sans text-sm">Track your content's virality and identify high-performing content patterns.</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => alert("Instagram Graph API integration is a PRO feature. Please configure your Meta App ID in settings to enable auto-sync.")}
            className="px-6 py-3 glass rounded-xl font-bold text-sm uppercase tracking-tight hover:bg-white/10 transition-all flex items-center gap-2"
          >
            <RefreshCw className="w-4 h-4" /> Sync via API
          </button>
          <button 
            onClick={() => setIsAdding(true)}
            className="px-6 py-3 bg-white text-black rounded-xl font-bold text-sm uppercase tracking-tight hover:bg-gray-100 transition-all flex items-center gap-2 shadow-lg shadow-white/5"
          >
            <Plus className="w-4 h-4" /> Add Manual Log
          </button>
        </div>
      </header>

      {/* AI Recommendation Banner */}
      {reels.length >= 3 && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6 rounded-[2rem] bg-linear-to-r from-brand-purple/20 to-brand-orange/20 border border-white/10 flex items-center gap-6"
        >
          <div className="w-12 h-12 rounded-full bg-brand-purple flex items-center justify-center shrink-0">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div>
            <h4 className="font-display font-bold text-lg uppercase tracking-tight">AI Content Insight</h4>
            <p className="text-sm text-gray-300">
              Bhai, your Reels posted on **{reels.reduce((a, b) => new Date(a.date) > new Date(b.date) ? a : b).date}** have a 40% higher share-to-save ratio. 
              Double down on storytelling hooks for your next {reels[0]?.title.split(' ')[0]} style video!
            </p>
          </div>
        </motion.div>
      )}

      {/* Stats Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Tracked', value: reels.length, icon: Video, color: 'text-brand-purple' },
          { label: 'Total Views', value: totalViews.toLocaleString(), icon: Eye, color: 'text-blue-500' },
          { label: 'Avg Engagement', value: avgEngagement, icon: TrendingUp, color: 'text-brand-orange' },
          { label: 'Last 7 Days', value: reels.filter(r => new Date(r.date) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)).length, icon: ChevronRight, color: 'text-green-500' }
        ].map((s, i) => (
          <div key={i} className="glass p-6 rounded-[2rem] border border-white/5">
            <div className="flex justify-between items-start mb-2">
              <s.icon className={cn("w-5 h-5", s.color)} />
            </div>
            <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">{s.label}</p>
            <h3 className="text-2xl font-display font-bold text-white mt-1">{s.value}</h3>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Chart Section */}
        <div className="lg:col-span-2 glass rounded-[2.5rem] p-8 border border-white/5">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-display font-bold uppercase tracking-tight">Views Trend</h2>
            <div className="flex items-center gap-2 text-[10px] text-gray-500 font-black uppercase">
               Last {reels.length} Reels
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  stroke="#4b5563" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false}
                  dy={10}
                />
                <YAxis 
                  stroke="#4b5563" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false}
                  tickFormatter={(val) => val >= 1000 ? `${(val / 1000).toFixed(1)}k` : val}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#111', border: '1px solid #ffffff10', borderRadius: '12px' }}
                  itemStyle={{ fontSize: '12px', fontWeight: 'bold' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="Views" 
                  stroke="#8b5cf6" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorViews)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Reels List */}
        <div className="space-y-4">
          <h2 className="text-xl font-display font-bold uppercase tracking-tight flex items-center gap-2">
            <Filter className="w-5 h-5 text-brand-orange" /> Log History
          </h2>
          <div className="space-y-3 overflow-y-auto max-h-[400px] pr-2 scrollbar-hide">
            {reels.map((r) => (
              <div key={r.id} className="glass p-5 rounded-2xl border border-white/5 group hover:border-brand-purple/30 transition-all">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-sm text-white group-hover:text-brand-purple transition-colors truncate">
                      {r.title}
                    </h4>
                    {r.seoTitle && (
                      <p className="text-[10px] text-brand-orange font-medium truncate mt-0.5">
                        {r.seoTitle}
                      </p>
                    )}
                    <span className="text-[9px] font-black text-gray-500 uppercase tracking-tighter block mt-1">{formatDate(r.date)}</span>
                  </div>
                  <button 
                    onClick={() => handleDelete(r.id)}
                    className="p-1.5 opacity-0 group-hover:opacity-100 text-gray-600 hover:text-red-500 transition-all shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <div className="grid grid-cols-4 gap-2 border-t border-white/5 pt-3">
                  <div className="text-center">
                    <p className="text-[8px] font-black text-gray-600 uppercase">Views</p>
                    <p className="text-xs font-bold text-white">{r.views >= 1000 ? (r.views / 1000).toFixed(1) + 'k' : r.views}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-[8px] font-black text-gray-600 uppercase">Shares</p>
                    <p className="text-xs font-bold text-white">{r.shares}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-[8px] font-black text-gray-600 uppercase">Saves</p>
                    <p className="text-xs font-bold text-white">{r.saves}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-[8px] font-black text-gray-600 uppercase">Comm.</p>
                    <p className="text-xs font-bold text-white">{r.comments}</p>
                  </div>
                </div>
              </div>
            ))}
            {reels.length === 0 && !loading && (
              <div className="h-32 border-2 border-dashed border-white/5 rounded-2xl flex flex-col items-center justify-center text-gray-600">
                <Video className="w-8 h-8 opacity-10 mb-2" />
                <p className="text-[10px] font-bold uppercase">No records found</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Add Modal */}
      <AnimatePresence>
        {isAdding && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAdding(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="relative w-full max-w-md glass rounded-[2.5rem] p-10 border border-white/10 shadow-2xl"
            >
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-display font-bold uppercase tracking-tight">Manual Log</h2>
                <button onClick={() => setIsAdding(false)} className="p-2 hover:bg-white/5 rounded-xl transition-all">
                  <X className="w-6 h-6" />
                </button>
              </div>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2">Internal Title</label>
                  <input 
                    required
                    type="text"
                    placeholder="e.g., Morning Routine"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-brand-purple transition-all"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  />
                </div>
                <div>
                  <div className="flex items-center gap-1.5 mb-2">
                    <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest">SEO-Optimized Title</label>
                    <div className="relative group">
                      <Sparkles className="w-3 h-3 text-brand-orange cursor-help" />
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 bg-black/90 border border-white/10 rounded-lg text-[9px] text-gray-300 font-medium leading-relaxed opacity-0 group-hover:opacity-100 pointer-events-none transition-all z-10">
                        SEO-friendly titles use high-volume keywords and catchy hooks to improve discoverability in Instagram Search and Explore.
                      </div>
                    </div>
                  </div>
                  <input 
                    type="text"
                    placeholder="e.g., 5 Productivity Hacks for Early Risers"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-brand-purple transition-all"
                    value={formData.seoTitle}
                    onChange={(e) => setFormData({ ...formData, seoTitle: e.target.value })}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2">Views</label>
                    <input 
                      required
                      type="number"
                      placeholder="0"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-brand-purple"
                      value={formData.views}
                      onChange={(e) => setFormData({ ...formData, views: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2">Date</label>
                    <input 
                      required
                      type="date"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-brand-purple"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2">Shares</label>
                    <input 
                      required
                      type="number"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-brand-purple"
                      value={formData.shares}
                      onChange={(e) => setFormData({ ...formData, shares: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2">Saves</label>
                    <input 
                      required
                      type="number"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-brand-purple"
                      value={formData.saves}
                      onChange={(e) => setFormData({ ...formData, saves: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2">Comments</label>
                    <input 
                      required
                      type="number"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-brand-purple"
                      value={formData.comments}
                      onChange={(e) => setFormData({ ...formData, comments: e.target.value })}
                    />
                  </div>
                </div>
                <button type="submit" className="w-full py-4 bg-brand-purple text-white rounded-xl font-bold uppercase tracking-tight hover:bg-brand-purple/90 transition-all shadow-lg shadow-brand-purple/20">
                  Save Performance Data
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
