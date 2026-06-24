import React from 'react';
import { useMemo, useState } from 'react';
import TeamCard from '../components/TeamCard.jsx';
import StatusMessage from '../components/StatusMessage.jsx';
import useFavorites from '../hooks/useFavorites.js';
import useTeams from '../hooks/useTeams.js';

function Home() {
  const { teams, loading, error } = useTeams();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [conference, setConference] = useState('All');
  const [query, setQuery] = useState('');

  const filteredTeams = useMemo(() => {
    return teams.filter((team) => {
      const matchesConference = conference === 'All' || team.conference === conference;
      const matchesQuery = team.full_name.toLowerCase().includes(query.toLowerCase());
      return matchesConference && matchesQuery;
    });
  }, [teams, conference, query]);

  return (
    <section className="page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">NBA database</p>
          <h1>NBA Teams</h1>
          <p>Squadre reali da balldontlie, immagini e descrizioni da TheSportsDB.</p>
        </div>
      </div>

      <div className="toolbar">
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Cerca squadra"
          aria-label="Cerca squadra"
        />
        <div className="segmented" aria-label="Filtra conference">
          {['All', 'East', 'West'].map((item) => (
            <button
              key={item}
              type="button"
              className={conference === item ? 'selected' : ''}
              onClick={() => setConference(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {loading && <StatusMessage title="Caricamento squadre..." />}
      {error && <StatusMessage title="Errore" text={error} />}
      {!loading && !error && filteredTeams.length === 0 && (
        <StatusMessage title="Nessun risultato" text="Prova una ricerca diversa." />
      )}

      <div className="team-grid">
        {filteredTeams.map((team) => (
          <TeamCard
            key={team.id}
            team={team}
            isFavorite={isFavorite(team.id)}
            onToggleFavorite={toggleFavorite}
          />
        ))}
      </div>
    </section>
  );
}

export default Home;
