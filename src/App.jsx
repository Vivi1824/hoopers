import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Home from './pages/Home.jsx';
import TeamDetail from './pages/TeamDetail.jsx';
import PlayerDetail from './pages/PlayerDetail.jsx';
import Favorites from './pages/Favorites.jsx';
import PlayerSearch from './pages/PlayerSearch.jsx';

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/players" element={<PlayerSearch />} />
          <Route path="/team/:id" element={<TeamDetail />} />
          <Route path="/player/:id" element={<PlayerDetail />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
