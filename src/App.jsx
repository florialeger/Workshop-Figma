import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HomePage } from '@/pages/HomePage';
import { TutorialPage } from '@/pages/TutorialPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/tuto/:id" element={<TutorialPage />} />
      </Routes>
    </Router>
  );
}

export default App;
