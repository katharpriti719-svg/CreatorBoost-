import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Zap, 
  TrendingUp, 
  Video, 
  MessageSquare, 
  Target, 
  Edit3, 
  Bot, 
  ArrowRight,
  Instagram,
  CheckCircle2,
  Menu,
  X
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils';

export default function LandingPage() {
  const { user, profile, login, upgradeToPro } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'all' | 'free' | 'pro'>('all');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isUpgrading, setIsUpgrading] = useState(false);

  const tools = [
    { id: 1, name: 'Trending Video Researcher', icon: TrendingUp, type: 'free', desc: 'Find viral patterns before everyone else.' },
    { id: 2, name: 'AI Script Writer', icon: Video, type: 'free', desc: 'Hooks, bodies, and CTAs that convert.' },
    { id: 3, name: 'Content Idea Generator', icon: Zap, type: 'free', desc: '30 ideas in seconds for your niche.' },
    { id: 4, name: 'Account Growth Analyzer', icon: Target, type: 'pro', desc: 'Deep dive into your engagement metrics.' },
    { id: 5, name: 'Follower Growth Planner', icon: Edit3, type: 'pro', desc: 'Step-by-step roadmap to 10k followers.' },
    { id: 6, name: 'Caption Writer', icon: MessageSquare, type: 'free', desc: 'Hinglish captions that sound human.' },
    { id: 7, name: 'CreatorBot AI Assistant', icon: Bot, type: 'pro', desc: 'Your personal Instagram growth coach.' },
  ];

  const filteredTools = tools.filter(t => activeTab === 'all' || t.type === activeTab);

  const handleStart = () => {
    if (user) {
      navigate('/dashboard');
    } else {
      login();
    }
  };

  const handleUpgrade = async () => {
    if (!user) {
      await login();
      return;
    }
    if (profile?.plan === 'pro') {
      navigate('/dashboard');
      return;
    }
    setIsUpgrading(true);
    // Simulate Stripe delay
    setTimeout(async () => {
      await upgradeToPro();
      setIsUpgrading(false);
      navigate('/dashboard');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-brand-dark text-white selection:bg-brand-purple/30">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-brand-dark/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-linear-to-br from-brand-purple to-brand-orange rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight">CreatorBoost</span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
            <button onClick={handleStart} className="px-5 py-2 bg-white text-black rounded-full hover:bg-gray-200 transition-all font-bold">
              {user ? 'Dashboard' : 'Start Free'}
            </button>
          </div>

          <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
        
        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden p-4 bg-brand-dark border-b border-white/5 animate-in fade-in slide-in-from-top-4 duration-300">
            <div className="flex flex-col gap-4 text-center">
              <a href="#features" onClick={() => setMobileMenuOpen(false)} className="py-2">Features</a>
              <a href="#pricing" onClick={() => setMobileMenuOpen(false)} className="py-2">Pricing</a>
              <button 
                onClick={() => { handleStart(); setMobileMenuOpen(false); }} 
                className="w-full h-12 bg-white text-black rounded-xl font-bold"
              >
                {user ? 'Dashboard' : 'Start Free'}
              </button>
            </div>
          </div>
        )}
      </nav>

      <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 px-4 overflow-hidden">
          {/* Background Glows */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-purple/20 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-brand-orange/10 rounded-full blur-[100px] pointer-events-none" />

          <div className="max-w-7xl mx-auto text-center relative z-10">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-gray-400 mb-8"
            >
              <Instagram className="w-3 h-3 text-brand-orange" />
              Built for 1k–10k Instagram Creators
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-8xl font-display font-bold tracking-tight mb-6"
            >
              Stop Guessing. <br />
              <span className="gradient-text">Start Growing.</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed font-sans"
            >
              Empowering Indian creators with AI-driven tools to viralize their content and build a massive loyal following.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <button 
                onClick={handleStart}
                className="group w-full sm:w-auto h-14 px-8 bg-linear-to-r from-brand-purple to-brand-purple/80 rounded-2xl flex items-center justify-center gap-2 font-bold text-lg hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                {user ? 'Go to Dashboard' : 'Start Growing for Free'}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="w-full sm:w-auto h-14 px-8 glass rounded-2xl flex items-center justify-center font-bold text-lg hover:bg-white/10 transition-all">
                See Tools
              </button>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-16 flex flex-wrap justify-center gap-8 text-sm font-medium text-gray-500"
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-purple" />
                7 Growth Tools
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-purple" />
                Start at ₹99/month
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-purple" />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20 px-4 bg-white/[0.02]">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">All the tools <span className="text-brand-purple">you need.</span></h2>
                <p className="text-gray-400 max-w-lg font-sans">Stop juggling 5 different apps. We've built everything you need to grow on Instagram, in one place.</p>
              </div>
              
              <div className="flex p-1 bg-white/5 rounded-xl border border-white/10 self-start">
                {['all', 'free', 'pro'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab as any)}
                    className={cn(
                      "px-6 py-2 rounded-lg text-sm font-bold uppercase tracking-wider transition-all",
                      activeTab === tab ? "bg-white text-black shadow-lg" : "text-gray-400 hover:text-white"
                    )}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTools.map((tool, index) => (
                <motion.div
                  key={tool.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  className="group glass p-8 rounded-3xl hover:border-brand-purple/50 transition-all cursor-default relative overflow-hidden"
                >
                   <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <tool.icon className="w-24 h-24" />
                   </div>
                   
                  <div className={cn(
                    "w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ring-1 ring-white/10 group-hover:ring-brand-purple/50 transition-all",
                    tool.type === 'pro' ? "bg-brand-purple/10 text-brand-purple" : "bg-white/5 text-gray-400 group-hover:text-white"
                  )}>
                    <tool.icon className="w-7 h-7" />
                  </div>
                  
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-xl font-display font-bold uppercase tracking-tight">{tool.name}</h3>
                    {tool.type === 'pro' && (
                      <span className="px-2 py-0.5 bg-brand-orange/20 text-brand-orange text-[10px] font-black uppercase rounded border border-brand-orange/30">PRO</span>
                    )}
                  </div>
                  <p className="text-gray-400 font-medium font-sans leading-relaxed">
                    {tool.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-32 px-4 relative">
           <div className="absolute top-0 left-0 w-full h-full bg-brand-purple/5 pointer-events-none blur-[100px]" />
          
          <div className="max-w-7xl mx-auto text-center relative z-10">
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">Simple, <span className="text-brand-orange">creator-friendly</span> pricing.</h2>
            <p className="text-gray-400 mb-16 max-w-xl mx-auto font-sans">No hidden fees. No complicated tiers. Just pure growth tools.</p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {/* Free Plan */}
              <div className="glass p-10 rounded-[2.5rem] flex flex-col text-left">
                <h3 className="text-2xl font-display font-bold mb-2 uppercase">Free</h3>
                <div className="flex items-baseline gap-1 mb-8 font-display">
                  <span className="text-5xl font-bold">₹0</span>
                </div>
                <ul className="space-y-4 mb-10 flex-grow font-sans">
                  <li className="flex items-center gap-3 text-gray-300">
                    <CheckCircle2 className="w-5 h-5 text-gray-600" />
                    3 Scripts / Month
                  </li>
                  <li className="flex items-center gap-3 text-gray-300">
                    <CheckCircle2 className="w-5 h-5 text-gray-600" />
                    5 Captions / Month
                  </li>
                  <li className="flex items-center gap-3 text-gray-300">
                    <CheckCircle2 className="w-5 h-5 text-gray-600" />
                    Trending Researcher
                  </li>
                </ul>
                <button onClick={handleStart} className="w-full h-14 rounded-2xl glass hover:bg-white/10 font-bold transition-all">
                  Get Started
                </button>
              </div>

              {/* Pro Monthly */}
              <div className="bg-brand-purple p-10 rounded-[2.5rem] flex flex-col text-left relative scale-105 shadow-2xl shadow-brand-purple/20">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-white text-brand-purple text-xs font-black uppercase rounded-full">
                  Most Popular
                </div>
                <h3 className="text-2xl font-display font-bold mb-2 uppercase">Pro Monthly</h3>
                <div className="flex items-baseline gap-1 mb-8 font-display">
                  <span className="text-5xl font-bold">₹99</span>
                  <span className="opacity-70">/mo</span>
                </div>
                <ul className="space-y-4 mb-10 flex-grow font-sans">
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5" />
                    Unlimited Everything
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5" />
                    Growth Planner (Pro)
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5" />
                    AI Assistant (Pro)
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5" />
                    Indian Niche Research
                  </li>
                </ul>
                <button onClick={handleUpgrade} disabled={isUpgrading} className="w-full h-14 rounded-2xl bg-white text-black font-bold hover:bg-gray-100 transition-all flex items-center justify-center">
                  {isUpgrading ? "Processing..." : profile?.plan === 'pro' ? "Go to Dashboard" : "Go Pro Now"}
                </button>
              </div>

              {/* Pro Annual */}
              <div className="glass p-10 rounded-[2.5rem] flex flex-col text-left">
                <h3 className="text-2xl font-display font-bold mb-2 uppercase">Pro Annual</h3>
                <div className="flex items-baseline gap-1 mb-8 font-display">
                  <span className="text-5xl font-bold">₹799</span>
                  <span className="text-gray-500">/yr</span>
                </div>
                <p className="text-brand-orange text-sm font-black uppercase mb-8">Save ₹389 / year</p>
                <ul className="space-y-4 mb-10 flex-grow font-sans">
                  <li className="flex items-center gap-3 text-gray-300">
                    <CheckCircle2 className="w-5 h-5 text-brand-purple" />
                    All Pro Benefits
                  </li>
                  <li className="flex items-center gap-3 text-gray-300">
                    <CheckCircle2 className="w-5 h-5 text-brand-purple" />
                    Priority Support
                  </li>
                  <li className="flex items-center gap-3 text-gray-300">
                    <CheckCircle2 className="w-5 h-5 text-brand-purple" />
                    Beta Access to New Tools
                  </li>
                </ul>
                <button onClick={handleUpgrade} disabled={isUpgrading} className="w-full h-14 rounded-2xl glass hover:bg-white/10 font-bold transition-all flex items-center justify-center">
                  {isUpgrading ? "Processing..." : profile?.plan === 'pro' ? "Go to Dashboard" : "Subscribe Yearly"}
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-20 px-4 border-t border-white/5 mt-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-brand-purple rounded flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="font-display font-bold text-lg tracking-tight">CreatorBoost</span>
          </div>
          
          <p className="text-gray-500 font-medium">Built with ❤️ for Indian Creators by Team CreatorBoost.</p>
          
          <div className="flex items-center gap-6 text-gray-400">
            <Instagram className="w-5 h-5 hover:text-white cursor-pointer transition-colors" />
            <span className="text-sm">Privacy</span>
            <span className="text-sm">Terms</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
