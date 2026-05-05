import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useAuth } from '../contexts/AuthContext';
import { generateCaptions } from '../lib/gemini';
import { db } from '../firebase';
import { collection, addDoc, doc, updateDoc, increment } from 'firebase/firestore';
import { MessageSquare, Wand2, Copy, Check, Hash, Info } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { cn } from '../lib/utils';

export default function CaptionWriter() {
  const { user, profile } = useAuth();
  const [topic, setTopic] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const canGenerate = profile?.plan === 'pro' || (profile?.usage.captions || 0) < 5;

  const handleGenerate = async () => {
    if (!user || !topic || !canGenerate) return;
    setLoading(true);
    try {
      const output = await generateCaptions(topic);
      setResult(output);

      await addDoc(collection(db, 'users', user.uid, 'generations'), {
        userId: user.uid,
        type: 'caption',
        input: { topic },
        output,
        createdAt: new Date().toISOString(),
      });

      const userDocRef = doc(db, 'users', user.uid);
      await updateDoc(userDocRef, {
        'usage.captions': increment(1),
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
       <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-white mb-2 uppercase tracking-tight">Caption & Hashtag Generator</h1>
          <p className="text-gray-400">Captions that sound human and hashtags that actually work.</p>
        </div>
        {!canGenerate && (
          <div className="px-4 py-2 bg-brand-orange/20 border border-brand-orange/30 rounded-xl flex items-center gap-2 text-brand-orange text-sm font-bold">
            <Info className="w-4 h-4" />
            Monthly limit reached. Upgrade to Pro!
          </div>
        )}
      </header>

      <div className="space-y-8">
        <div className="glass p-8 rounded-[2.5rem] space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 ml-1">What is your post about?</label>
            <input 
              placeholder="Ex: My trip to Goa for sunrise suring..."
              className="w-full h-14 bg-white/5 border border-white/10 rounded-2xl px-6 text-sm focus:border-brand-purple outline-hidden transition-all"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            />
          </div>
          <button 
            onClick={handleGenerate}
            disabled={loading || !topic || !canGenerate}
            className="w-full h-14 bg-brand-purple hover:bg-brand-purple/80 text-white rounded-2xl font-bold flex items-center justify-center gap-2 transition-all disabled:opacity-50"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <>Write Captions <Wand2 className="w-5 h-5" /></>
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
                  <Hash className="w-4 h-4 text-brand-orange" />
                  <span className="text-xs font-black uppercase tracking-widest">Suggested Captions</span>
                </div>
                <button 
                  onClick={copyToClipboard}
                  className="p-2 hover:bg-white/10 rounded-lg transition-all text-gray-400 hover:text-white flex items-center gap-2 text-xs font-bold"
                >
                  {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                  {copied ? 'Copied' : 'Copy All'}
                </button>
              </div>
              <div className="p-10 prose prose-invert prose-p:text-gray-300 prose-headings:font-display prose-headings:font-bold max-w-none font-sans">
                <ReactMarkdown>{result}</ReactMarkdown>
              </div>
            </motion.div>
          ) : (
             <div className="h-full border-2 border-dashed border-white/10 rounded-[2.5rem] flex flex-col items-center justify-center text-center p-12 text-gray-500">
              <MessageSquare className="w-12 h-12 opacity-10 mb-4" />
              <h3 className="font-display font-bold text-xl mb-1 uppercase tracking-tight">Write better captions.</h3>
              <p className="text-sm max-w-xs uppercase tracking-tighter font-black opacity-40">Hinglish • Engaging • Viral Hashtags</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
