import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import ScrollProgress from './components/ScrollProgress';
import SpaceBackdrop from './components/SpaceBackdrop';
import CommandPalette from './components/CommandPalette';
import Home from './pages/Home';

function App() {
  return (
    <Router>
      <div className="relative min-h-screen bg-ink text-neutral-300">
        <SpaceBackdrop />
        <ScrollProgress />
        <Navigation />
        <div className="relative z-10">
          <Routes>
            <Route path="/" element={<Home />} />
          </Routes>
        </div>
        <CommandPalette />
      </div>
    </Router>
  );
}

export default App;
