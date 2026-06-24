import React from 'react';
import { useEffect, useState } from 'react';
import PlayerCard from '../components/PlayerCard.jsx';
import StatusMessage from '../components/StatusMessage.jsx';
import { searchPlayers } from '../services/api.js';

function PlayerSearch() {
  const [query, setQuery] = useState('curry');
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (query.trim().length < 2) {
      setPlayers([]);
      return;
    }

    const timeout = setTimeout(async () => {
      setLoading(true);
      const result = await searchPlayers(query);
      setPlayers(result.data);
      setLoading(false);
    }, 350);

    return () => clearTimeout(timeout);
  }, [query]);

  return (
    <section className="page narrow">
      <div className="page-heading">
        <div>
          <p className="eyebrow">Search player</p>
          <h1>Giocatori</h1>
          <p>Ricerca con autocomplete leggero su balldontlie.</p>
        </div>
      </div>

      <div className="toolbar single">
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Cerca giocatore"
          aria-label="Cerca giocatore"
        />
      </div>

      {loading && <StatusMessage title="Ricerca in corso..." />}
      {!loading && query.trim().length >= 2 && players.length === 0 && (
        <StatusMessage title="Nessun giocatore trovato" />
      )}

      <div className="player-list">
        {players.map((player) => (
          <PlayerCard key={player.id} player={player} />
        ))}
      </div>
    </section>
  );
}

export default PlayerSearch;
