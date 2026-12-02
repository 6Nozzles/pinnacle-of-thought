import { Routes, Route } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ResourcesPage from './pages/ResourcesPage';
import ConditionDetailPage from './pages/ConditionDetailPage';
import IqTestPage from './pages/IqTestPage';
import MindfulnessPage from './pages/MindfulnessPage';
import GetHelp from './pages/GetHelp';
import AboutPage from './pages/AboutPage';

export default function App() {
  return (
    <div className="sky-background relative min-h-screen w-full overflow-x-hidden text-slate-900">
      <div className="sky-clouds-slow" aria-hidden="true" />
      <div className="sky-clouds" aria-hidden="true" />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar />
        <main className="mx-auto w-full min-w-0 max-w-5xl flex-1 px-4 pt-28 pb-10 sm:px-8 sm:pt-32">
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/quizzes" element={<ResourcesPage />} />
            <Route path="/resources" element={<ResourcesPage />} />
            <Route path="/resources/:slug" element={<ConditionDetailPage />} />
            <Route path="/iq-test" element={<IqTestPage />} />
            <Route path="/mindfulness" element={<MindfulnessPage />} />
            <Route path="/get-help" element={<GetHelp />} />
            <Route path="/about-page" element={<AboutPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </div>
  );
}