import { Navbar } from './components/Navbar';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Home } from './pages/Home';
import { Explore } from './pages/Explore';
import { CampDetail } from './pages/CampDetail';
import { Saved } from './pages/Saved';
import { Profile } from './pages/Profile';
import { AuthPage } from './pages/AuthPage'; 
import type { JSX } from 'react/jsx-runtime';

function ProtectedRoute({ children }: { children: JSX.Element }) {
  const token = localStorage.getItem('acc_token');
  if (!token) {
    return <Navigate to="/" replace />;
  }
  return children;
}

function PublicRoute({ children }: { children: JSX.Element }) {
  const token = localStorage.getItem('acc_token');
  if (token) {
    return <Navigate to="/home" replace />;
  }
  return children;
}

function AppContent() {
  const location = useLocation();
  
  const isAuthRoute = location.pathname === '/' || location.pathname === '/auth';

  return (
    <div className="min-h-screen bg-[#FCF9F2]">
      {!isAuthRoute && <Navbar />}
      
      <main className="min-h-screen">
        <Routes>
          <Route path="/" element={<PublicRoute><AuthPage /></PublicRoute>} />
          <Route path="/auth" element={<PublicRoute><AuthPage /></PublicRoute>} />
          
          <Route path="/home" element={<ProtectedRoute><Home /></ProtectedRoute>} />
          <Route path="/explore" element={<ProtectedRoute><Explore /></ProtectedRoute>} />
          <Route path="/saved" element={<ProtectedRoute><Saved /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          
          <Route path="/campdetail/:id" element={<ProtectedRoute><CampDetail /></ProtectedRoute>} />
          
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}