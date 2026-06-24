import React from 'react';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

function PlayerCard({ player }) {
  const fullName = `${player.first_name} ${player.last_name}`;

  return (
    <Link className="player-card" to={`/player/${player.id}`}>
      <div>
        <h3>{fullName}</h3>
        <p>
          {player.position || 'N/D'} · {player.team?.full_name || 'Free agent'}
        </p>
      </div>
      <ChevronRight size={20} />
    </Link>
  );
}

export default PlayerCard;
