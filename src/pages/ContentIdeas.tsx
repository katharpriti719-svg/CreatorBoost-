import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useAuth } from '../contexts/AuthContext';
import { generateContentIdeas } from '../lib/gemini';
import { db } from '../firebase';
import { collection, addDoc } from 'firebase/firestore';
import { Lightbulb, Wand2, Copy, Check, Sparkles } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { cn } from '../lib/utils';

export default function ContentIdeas() {
  const { user, profile } = useAuth();
  const [niche, setNiche] = useState(profile?.niche || '');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!user || !niche) return;
    setLoading(true);
    try {
      const output = await generateContentIdeas(niche);
      setResult(output);

      await addDoc(collection(db, 'users', user.uid, 'generations'), {
        userId: user.uid,
        type: 'idea',
        input: { niche },
        output,
        createdAt: new Date().toISOString(),
      });
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (!result) return;
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header>
        <h1 className="text-3xl font-display font-bold text-white mb-2 uppercase tracking-tight">Content Idea Generator</h1>
        <p className="text-gray-400">Never run out of things to post. Get 30 viral ideas for your niche.</p>
      </header>

      <div className="space-y-8">
        <div className="glass p-8 rounded-[2.5rem] flex flex-col md:flex-row items-center gap-6">
          <div className="flex-grow w-full space-y-2">
            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 ml-1">Your Niche</label>
            <input 
              placeholder="Ex: Indian Street Food, Software Dev in India, etc."
              className="w-full h-14 bg-white/5 border border-white/10 rounded-2xl px-6 text-sm focus:border-brand-purple outline-hidden transition-all"
              value={niche}
              onChange={(e) => setNiche(e.target.value)}
            />
          </div>
          <button 
            onClick={handleGenerate}
            disabled={loading || !niche}
            className="w-full md:w-auto h-14 px-10 bg-linear-to-r from-brand-purple to-brand-orange text-white rounded-2xl font-bold flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <>Generate 30 Ideas <Sparkles className="w-5 h-5" /></>
            )}
          </button>
        </div>

        <div className="min-h-[400px]">
          {result ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass rounded-[2.5rem] overflow-hidden"
            >
              <div className="bg-white/5 px-8 py-4 border-b border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Lightbulb className="w-4 h-4 text-brand-orange" />
                  <span className="text-xs font-black uppercase tracking-widest">30 Viral Ideas</span>
                </div>
                <button 
                  onClick={copyToClipboard}
                  className="p-2 hover:bg-white/10 rounded-lg transition-all text-gray-400 hover:text-white flex items-center gap-2 text-xs font-bold"
                >
                  {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                  {copied ? 'Copied' : 'Copy All'}
                </button>
              </div>
              <div className="p-10 prose prose-invert prose-p:text-gray-300 prose-headings:font-display prose-headings:font-bold prose-li:text-gray-300 prose-ol:list-decimal prose-ol:pl-4 max-w-none font-sans">
                <ReactMarkdown>{result}</ReactMarkdown>
              </div>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-48 border-2 border-dashed border-white/5 rounded-3xl flex flex-col items-center justify-center p-6 text-center text-gray-600">
                  <Lightbulb className="w-8 h-8 opacity-10 mb-2" />
                  <p className="text-[10px] uppercase font-bold tracking-widest">Idea Slot {i}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
