import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { doc, updateDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from '../contexts/AuthContext';
import { Instagram, ArrowRight, User, Users, Compass } from 'lucide-react';

export default function Onboarding() {
  const { user, profile } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [niche, setNiche] = useState('');
  const [followerCount, setFollowerCount] = useState<number>(0);
  const [contentType, setContentType] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFinish = async () => {
    if (!user) return;
    setIsSubmitting(true);
    try {
      const userDocRef = doc(db, 'users', user.uid);
      await updateDoc(userDocRef, {
        niche,
        followerCount,
        contentType,
      });
      navigate('/dashboard');
    } catch (error) {
      console.error("Onboarding error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const nextStep = () => setStep(step + 1);

  return (
    <div className="min-h-screen bg-brand-dark flex flex-col items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-brand-purple/5 pointer-events-none blur-[100px]" />
      
      <div className="max-w-md w-full relative z-10">
        <div className="text-center mb-10">
          <div className="w-12 h-12 bg-linear-to-br from-brand-purple to-brand-orange rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Instagram className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-3xl font-display font-bold mb-2">Welcome to CreatorBoost</h1>
          <p className="text-gray-400">Let's personalize your growth engine.</p>
        </div>

        <div className="glass p-8 rounded-[2rem]">
          {step === 1 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
              <div className="flex items-center gap-3 text-brand-purple mb-2">
                <Compass className="w-5 h-5" />
                <span className="text-sm font-bold uppercase tracking-widest">Step 1 of 3</span>
              </div>
              <h2 className="text-2xl font-display font-bold">What is your niche?</h2>
              <p className="text-gray-400 text-sm">This helps our AI generate highly relevant content for your audience.</p>
              
              <div className="grid grid-cols-2 gap-3">
                {['Tech & Gadgets', 'Fashion', 'Fitness', 'Food', 'Travel', 'Education', 'Entertainment', 'Finance'].map((n) => (
                  <button
                    key={n}
                    onClick={() => setNiche(n)}
                    className={`p-3 rounded-xl border text-sm font-bold transition-all ${niche === n ? 'bg-brand-purple border-brand-purple text-white' : 'border-white/10 text-gray-400 hover:border-white/30'}`}
                  >
                    {n}
                  </button>
                ))}
              </div>
              <input 
                placeholder="Other niche..." 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-brand-purple outline-hidden transition-all"
                value={niche}
                onChange={(e) => setNiche(e.target.value)}
              />
              
              <button 
                disabled={!niche}
                onClick={nextStep}
                className="w-full h-14 bg-white text-black rounded-xl font-bold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100 transition-all"
              >
                Next <ArrowRight className="w-5 h-5" />
              </button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
              <div className="flex items-center gap-3 text-brand-purple mb-2">
                <Users className="w-5 h-5" />
                <span className="text-sm font-bold uppercase tracking-widest">Step 2 of 3</span>
              </div>
              <h2 className="text-2xl font-display font-bold">Follower Count?</h2>
              <p className="text-gray-400 text-sm">We tailor our strategies based on your current account size.</p>
              
              <div className="space-y-3">
                {[
                  { range: '0 - 1k', value: 500 },
                  { range: '1k - 5k', value: 3000 },
                  { range: '5k - 10k', value: 7500 },
                  { range: '10k+', value: 15000 }
                ].map((item) => (
                  <button
                    key={item.range}
                    onClick={() => setFollowerCount(item.value)}
                    className={`w-full p-4 rounded-xl border text-left font-bold transition-all ${followerCount === item.value ? 'bg-brand-purple border-brand-purple text-white' : 'border-white/10 text-gray-400 hover:border-white/30'}`}
                  >
                    {item.range}
                  </button>
                ))}
              </div>
              
              <button 
                disabled={!followerCount}
                onClick={nextStep}
                className="w-full h-14 bg-white text-black rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-gray-100 transition-all"
              >
                Next <ArrowRight className="w-5 h-5" />
              </button>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
              <div className="flex items-center gap-3 text-brand-purple mb-2">
                <User className="w-5 h-5" />
                <span className="text-sm font-bold uppercase tracking-widest">Step 3 of 3</span>
              </div>
              <h2 className="text-2xl font-display font-bold">Primary Content Type?</h2>
              <p className="text-gray-400 text-sm">Do you focus on Reels, Carousels, or overall lifestyle content?</p>
              
              <div className="space-y-3">
                {['Mainly Reels', 'Carousels & Info', 'Personal Lifestyle', 'Brand / Product'].map((type) => (
                  <button
                    key={type}
                    onClick={() => setContentType(type)}
                    className={`w-full p-4 rounded-xl border text-left font-bold transition-all ${contentType === type ? 'bg-brand-purple border-brand-purple text-white' : 'border-white/10 text-gray-400 hover:border-white/30'}`}
                  >
                    {type}
                  </button>
                ))}
              </div>
              
              <button 
                disabled={!contentType || isSubmitting}
                onClick={handleFinish}
                className="w-full h-14 bg-linear-to-r from-brand-purple to-brand-orange text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                {isSubmitting ? 'Setting up...' : "Let's Go!"} <ArrowRight className="w-5 h-5" />
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
