import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import ResourcesPage from './pages/ResourcesPage';
import ConditionDetailPage from './pages/ConditionDetailPage';

export default function App() {
  return (
    <div className="sky-background min-h-screen w-full text-slate-900">
      <div className="sky-clouds-slow" aria-hidden="true" />
      <div className="sky-clouds" aria-hidden="true" />

      <div className="relative z-10">
        <Navbar />
        <div className="mx-auto w-full min-w-0 max-w-5xl px-4 pt-28 pb-8 sm:px-8 sm:pt-32">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/quizzes" element={<ResourcesPage />} />
            <Route path="/resources" element={<ResourcesPage />} />
            <Route path="/resources/:slug" element={<ConditionDetailPage />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}