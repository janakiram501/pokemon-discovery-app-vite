import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import PokemonDiscovery from './components/PokemonDiscovery';
import MyCollection from './components/MyCollection';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <header className="app-header">
          <nav>
            <Link to="/" className="nav-link">Pokemon Discovery</Link>
            <Link to="/collection" className="nav-link">My Collection</Link>
          </nav>
        </header>
        <main>
          <Routes>
            <Route path="/" element={<PokemonDiscovery />} />
            <Route path="/collection" element={<MyCollection />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;