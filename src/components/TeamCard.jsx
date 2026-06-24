import React from 'react';
import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

function TeamCard({ team, isFavorite, onToggleFavorite }) {
  return (
    <article className="team-card">
      <button
        className={`icon-button favorite ${isFavorite ? 'active' : ''}`}
        type="button"
        onClick={(event) => {
          event.preventDefault();
          onToggleFavorite(team.id);
        }}
        aria-label={isFavorite ? 'Rimuovi dai preferiti' : 'Aggiungi ai preferiti'}
        title={isFavorite ? 'Rimuovi dai preferiti' : 'Aggiungi ai preferiti'}
      >
        <Heart size={18} fill={isFavorite ? 'currentColor' : 'none'} />
      </button>

      <Link to={`/team/${team.id}`} className="team-card-link">
        <div className="logo-shell">
          <img src={team.artwork?.badge} alt={`${team.full_name} logo`} />
        </div>
        <div>
          <p className="eyebrow">{team.conference} Conference</p>
          <h2>{team.full_name}</h2>
          <p>{team.division} Division</p>
        </div>
        <span className="abbreviation">{team.abbreviation}</span>
      </Link>
    </article>
  );
}

export default TeamCard;
