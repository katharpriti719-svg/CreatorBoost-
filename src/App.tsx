import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import LandingPage from './pages/LandingPage';
import DashboardLayout from './components/DashboardLayout';
import DashboardOverview from './pages/DashboardOverview';
import Trends from './pages/Trends';
import ScriptWriter from './pages/ScriptWriter';
import ContentIdeas from './pages/ContentIdeas';
import CaptionWriter from './pages/CaptionWriter';
import ReelTracker from './pages/ReelTracker';
import GrowthPlanner from './pages/GrowthPlanner';
import CreatorBot from './pages/CreatorBot';
import Onboarding from './pages/Onboarding';

const PrivateRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, profile, loading } = useAuth();
  
  if (loading) return (
    <div className="min-h-screen bg-brand-dark flex items-center justify-center">
      <div className="w-12 h-12 border-4 border-brand-purple border-t-transparent rounded-full animate-spin"></div>
    </div>
  );
  
  if (!user) return <Navigate to="/" />;

  // If user exists but needs onboarding
  if (user && profile && !profile.niche) {
    // Only allow navigating to onboarding
    if (window.location.pathname !== '/onboarding') {
      return <Navigate to="/onboarding" />;
    }
  }

  return <>{children}</>;
};

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/onboarding" element={<PrivateRoute><Onboarding /></PrivateRoute>} />
          
          <Route path="/dashboard" element={<PrivateRoute><DashboardLayout /></PrivateRoute>}>
            <Route index element={<DashboardOverview />} />
            <Route path="trends" element={<Trends />} />
            <Route path="reels" element={<ReelTracker />} />
            <Route path="script-writer" element={<ScriptWriter />} />
            <Route path="content-ideas" element={<ContentIdeas />} />
            <Route path="captions" element={<CaptionWriter />} />
            <Route path="growth-planner" element={<GrowthPlanner />} />
            <Route path="creator-bot" element={<CreatorBot />} />
          </Route>
        </Routes>
      </AuthProvider>
    </Router>
  );
}
