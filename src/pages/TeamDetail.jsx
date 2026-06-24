import React from 'react';
import { ArrowLeft, Heart, UserRound } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import PlayerCard from '../components/PlayerCard.jsx';
import StatusMessage from '../components/StatusMessage.jsx';
import useFavorites from '../hooks/useFavorites.js';
import { getPlayersByTeam, getTeam, getTeamArtwork } from '../services/api.js';

function TeamDetail() {
  const { id } = useParams();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [team, setTeam] = useState(null);
  const [artwork, setArtwork] = useState(null);
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;

    async function loadDetail() {
      try {
        setLoading(true);
        const teamResult = await getTeam(id);
        if (!teamResult.data) throw new Error('Team not found');

        const [imageData, playerResult] = await Promise.all([
          getTeamArtwork(teamResult.data.full_name),
          getPlayersByTeam(id),
        ]);

        if (!cancelled) {
          setTeam(teamResult.data);
          setArtwork(imageData);
          setPlayers(playerResult.data);
          setError('');
        }
      } catch {
        if (!cancelled) {
          setError('Non riesco a caricare il dettaglio squadra.');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadDetail();

    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) return <StatusMessage title="Caricamento dettaglio..." />;
  if (error) return <StatusMessage title="Errore" text={error} />;
  if (!team) return <StatusMessage title="Squadra non trovata" />;

  return (
    <section className="page">
      <Link className="back-link" to="/">
        <ArrowLeft size={18} />
        Torna alle squadre
      </Link>

      <div className="detail-hero">
        {artwork?.banner && <img className="hero-bg" src={artwork.banner} alt="" />}
        <div className="detail-hero-content">
          <div className="hero-logo">
            <img src={artwork?.badge} alt={`${team.full_name} logo`} />
          </div>
          <div>
            <p className="eyebrow">{team.conference} · {team.division}</p>
            <h1>{team.full_name}</h1>
            <p>{team.city} · {team.abbreviation}</p>
          </div>
          <button
            className={`primary-icon favorite ${isFavorite(team.id) ? 'active' : ''}`}
            type="button"
            onClick={() => toggleFavorite(team.id)}
            aria-label={isFavorite(team.id) ? 'Rimuovi dai preferiti' : 'Aggiungi ai preferiti'}
            title={isFavorite(team.id) ? 'Rimuovi dai preferiti' : 'Aggiungi ai preferiti'}
          >
            <Heart size={20} fill={isFavorite(team.id) ? 'currentColor' : 'none'} />
          </button>
        </div>
      </div>

      <div className="detail-layout">
        <section className="info-panel">
          <h2>Dettagli squadra</h2>
          <p>{artwork?.description || 'Descrizione non disponibile da TheSportsDB.'}</p>
          <dl className="stats-grid">
            <div>
              <dt>Coach</dt>
              <dd>Non disponibile da balldontlie free endpoint</dd>
            </div>
            <div>
              <dt>Stadio</dt>
              <dd>{artwork?.stadium || 'N/D'}</dd>
            </div>
            <div>
              <dt>Conference</dt>
              <dd>{team.conference}</dd>
            </div>
            <div>
              <dt>Division</dt>
              <dd>{team.division}</dd>
            </div>
          </dl>
        </section>

        <section className="info-panel">
          <div className="panel-heading">
            <h2>Roster</h2>
            <span>
              <UserRound size={16} />
              {players.length}
            </span>
          </div>
          {players.length === 0 ? (
            <p>Roster non disponibile con i dati attuali.</p>
          ) : (
            <div className="player-list compact">
              {players.map((player) => (
                <PlayerCard key={player.id} player={player} />
              ))}
            </div>
          )}
        </section>
      </div>
    </section>
  );
}

export default TeamDetail;
