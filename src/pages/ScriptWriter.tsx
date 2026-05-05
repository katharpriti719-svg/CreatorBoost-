import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useAuth } from '../contexts/AuthContext';
import { generateContentScript } from '../lib/gemini';
import { db } from '../firebase';
import { collection, addDoc, doc, updateDoc, increment } from 'firebase/firestore';
import { Video, Wand2, Copy, Check, Info } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { cn } from '../lib/utils';

export default function ScriptWriter() {
  const { user, profile } = useAuth();
  const [topic, setTopic] = useState('');
  const [language, setLanguage] = useState('Hinglish');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const canGenerate = profile?.plan === 'pro' || (profile?.usage.scripts || 0) < 3;

  const handleGenerate = async () => {
    if (!user || !topic || !canGenerate) return;
    setLoading(true);
    try {
      const output = await generateContentScript(topic, language);
      setResult(output);

      // Save to history
      await addDoc(collection(db, 'users', user.uid, 'generations'), {
        userId: user.uid,
        type: 'script',
        input: { topic, language },
        output,
        createdAt: new Date().toISOString(),
      });

      // Update usage
      const userDocRef = doc(db, 'users', user.uid);
      await updateDoc(userDocRef, {
        'usage.scripts': increment(1),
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
          <h1 className="text-3xl font-display font-bold text-white mb-2 uppercase">AI Script Writer</h1>
          <p className="text-gray-400">Viral Reel scripts for your audience in seconds.</p>
        </div>
        {!canGenerate && (
          <div className="px-4 py-2 bg-brand-orange/20 border border-brand-orange/30 rounded-xl flex items-center gap-2 text-brand-orange text-sm font-bold">
            <Info className="w-4 h-4" />
            Monthly limit reached. Upgrade to Pro!
          </div>
        )}
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Sidebar Controls */}
        <div className="space-y-6">
          <div className="glass p-6 rounded-3xl space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-gray-500">Script Topic</label>
              <textarea 
                placeholder="Ex: Why you should start investing in your 20s"
                className="w-full h-32 bg-white/5 border border-white/10 rounded-2xl p-4 text-sm focus:border-brand-purple outline-hidden transition-all resize-none"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-gray-500">Language</label>
              <select 
                className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-sm focus:border-brand-purple outline-hidden transition-all appearance-none"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
              >
                <option value="Hinglish">Hinglish</option>
                <option value="English">English</option>
                <option value="Hindi">Hindi</option>
              </select>
            </div>

            <button 
              onClick={handleGenerate}
              disabled={loading || !topic || !canGenerate}
              className="w-full h-14 bg-brand-purple hover:bg-brand-purple/80 text-white rounded-2xl font-bold flex items-center justify-center gap-2 transition-all disabled:opacity-50"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>Wand <Wand2 className="w-5 h-5" /></>
              )}
            </button>
          </div>
          
          <div className="p-6 rounded-3xl border border-white/5 bg-white/[0.02] text-xs text-gray-500 space-y-2">
            <p className="font-bold text-gray-400 uppercase tracking-tight">Usage Tip:</p>
            <p>Be specific with your topic for better results. Instead of 'Fitness', try '3 exercises to build core strength at home'.</p>
          </div>
        </div>

        {/* Output Section */}
        <div className="md:col-span-2 min-h-[400px]">
          {result ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass rounded-3xl overflow-hidden h-full flex flex-col"
            >
              <div className="bg-white/5 px-6 py-4 border-b border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Video className="w-4 h-4 text-brand-purple" />
                  <span className="text-xs font-black uppercase tracking-widest">Generated Script</span>
                </div>
                <button 
                  onClick={copyToClipboard}
                  className="p-2 hover:bg-white/10 rounded-lg transition-all text-gray-400 hover:text-white flex items-center gap-2 text-xs font-bold"
                >
                  {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
              <div className="p-8 prose prose-invert prose-p:text-gray-300 prose-headings:font-display prose-headings:font-bold prose-headings:uppercase prose-headings:tracking-tight max-w-none overflow-y-auto max-h-[600px] font-sans">
                <ReactMarkdown>{result}</ReactMarkdown>
              </div>
            </motion.div>
          ) : (
            <div className="h-full border-2 border-dashed border-white/10 rounded-[2.5rem] flex flex-col items-center justify-center text-center p-8 text-gray-500">
              <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4">
                <Video className="w-8 h-8 opacity-20" />
              </div>
              <h3 className="font-display font-bold text-xl mb-1 uppercase tracking-tight">No script generated yet</h3>
              <p className="text-sm max-w-xs">Fill in the details on the left and click 'Generate' to see the magic happen.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
