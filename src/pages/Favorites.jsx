import React from 'react';
import TeamCard from '../components/TeamCard.jsx';
import StatusMessage from '../components/StatusMessage.jsx';
import useFavorites from '../hooks/useFavorites.js';
import useTeams from '../hooks/useTeams.js';

function Favorites() {
  const { teams, loading } = useTeams();
  const { favoriteIds, isFavorite, toggleFavorite } = useFavorites();
  const favorites = teams.filter((team) => favoriteIds.includes(team.id));

  return (
    <section className="page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">LocalStorage bonus</p>
          <h1>Preferiti</h1>
          <p>Le squadre salvate restano disponibili nello stesso browser.</p>
        </div>
      </div>

      {loading && <StatusMessage title="Caricamento preferiti..." />}
      {!loading && favorites.length === 0 && (
        <StatusMessage title="Nessuna squadra salvata" text="Torna alla home e premi il cuore su una card." />
      )}

      <div className="team-grid">
        {favorites.map((team) => (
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

export default Favorites;
