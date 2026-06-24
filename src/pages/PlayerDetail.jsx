import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import StatusMessage from '../components/StatusMessage.jsx';
import { getPlayer, getPlayerArtwork, getPlayerSeasonAverage } from '../services/api.js';

function formatValue(value) {
  return value ?? 'N/D';
}

function PlayerDetail() {
  const { id } = useParams();
  const [player, setPlayer] = useState(null);
  const [artwork, setArtwork] = useState(null);
  const [averages, setAverages] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;

    async function loadPlayer() {
      try {
        setLoading(true);
        const playerResult = await getPlayer(id);
        if (!playerResult.data) throw new Error('Player not found');

        const fullName = `${playerResult.data.first_name} ${playerResult.data.last_name}`;
        const [imageData, statsResult] = await Promise.all([
          getPlayerArtwork(fullName),
          getPlayerSeasonAverage(id),
        ]);

        if (!cancelled) {
          setPlayer(playerResult.data);
          setArtwork(imageData);
          setAverages(statsResult.data);
          setError('');
        }
      } catch {
        if (!cancelled) {
          setError('Non riesco a caricare il dettaglio giocatore.');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadPlayer();

    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) return <StatusMessage title="Caricamento giocatore..." />;
  if (error) return <StatusMessage title="Errore" text={error} />;
  if (!player) return <StatusMessage title="Giocatore non trovato" />;

  const fullName = `${player.first_name} ${player.last_name}`;

  return (
    <section className="page">
      <Link className="back-link" to={player.team?.id ? `/team/${player.team.id}` : '/players'}>
        <ArrowLeft size={18} />
        Torna indietro
      </Link>

      <div className="player-detail">
        <div className="player-photo">
          <img src={artwork?.photo} alt={fullName} />
        </div>
        <div className="player-summary">
          <p className="eyebrow">{player.team?.full_name || 'Free agent'}</p>
          <h1>{fullName}</h1>
          <p>{artwork?.description || 'Bio non disponibile da TheSportsDB.'}</p>
        </div>
      </div>

      <div className="detail-layout">
        <section className="info-panel">
          <h2>Profilo</h2>
          <dl className="stats-grid">
            <div>
              <dt>Ruolo</dt>
              <dd>{formatValue(player.position)}</dd>
            </div>
            <div>
              <dt>Altezza</dt>
              <dd>{formatValue(player.height)}</dd>
            </div>
            <div>
              <dt>Peso</dt>
              <dd>{formatValue(player.weight)}</dd>
            </div>
            <div>
              <dt>Maglia</dt>
              <dd>{formatValue(player.jersey_number)}</dd>
            </div>
            <div>
              <dt>College</dt>
              <dd>{formatValue(player.college)}</dd>
            </div>
            <div>
              <dt>Paese</dt>
              <dd>{formatValue(player.country)}</dd>
            </div>
          </dl>
        </section>

        <section className="info-panel">
          <h2>Stats base</h2>
          {averages ? (
            <dl className="stats-grid">
              <div>
                <dt>Punti</dt>
                <dd>{averages.pts}</dd>
              </div>
              <div>
                <dt>Assist</dt>
                <dd>{averages.ast}</dd>
              </div>
              <div>
                <dt>Rimbalzi</dt>
                <dd>{averages.reb}</dd>
              </div>
              <div>
                <dt>Minuti</dt>
                <dd>{averages.min}</dd>
              </div>
            </dl>
          ) : (
            <p>Le season averages richiedono un tier balldontlie che includa questo endpoint.</p>
          )}
        </section>
      </div>
    </section>
  );
}

export default PlayerDetail;
