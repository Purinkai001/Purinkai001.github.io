// src/App.jsx
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import QuizPage from './pages/QuizPage';
import ResultsPage from './pages/ResultsPage';
import SolutionsPage from './pages/SolutionsPage';
import AnalyticsPage from './pages/AnalyticsPage';
import FlashcardSetupPage from './pages/FlashcardSetupPage';
import FlashcardDeckPage from './pages/FlashcardDeckPage';

function App() {
  return (
    <div className="bg-gray-50 min-h-screen font-sans">
      <Navbar />
      <main className="py-8">
        <Routes>
          {/* Existing Quiz Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/quiz" element={<QuizPage />} />
          <Route path="/results/:entryId" element={<ResultsPage />} />
          <Route path="/solutions/:entryId" element={<SolutionsPage />} />
          <Route path="/analytics" element={<AnalyticsPage />} />

          {/* Updated Flashcard Routes */}
          <Route path="/flashcards" element={<FlashcardSetupPage />} />
          {/* This single route now handles both pre-defined and custom decks */}
          <Route path="/flashcards/deck" element={<FlashcardDeckPage />} />

          <Route path="*" element={<HomePage />} /> {/* Fallback route */}
        </Routes>
      </main>
    </div>
  );
}

export default App;