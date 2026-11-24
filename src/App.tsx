import { Routes, Route} from 'react-router-dom';
import HomePage from './pages/HomePage.tsx';

export default function App(){
  return (
    <div className="min-h-screen bg-zinc-900 text-zinc-100 p-8">
      <div className="max-w-5xl mx-auto">
        <Routes>
          <Route path ="/" element={<HomePage />} />

        </Routes>
      </div>
    </div>
  )
}