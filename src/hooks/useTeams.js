import { useEffect, useState } from 'react';
import { getTeamArtwork, getTeams } from '../services/api';

export default function useTeams() {
  const [teams, setTeams] = useState([]);
  const [source, setSource] = useState('balldontlie');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;

    async function loadTeams() {
      try {
        setLoading(true);
        const result = await getTeams();
        const nbaTeams = result.data.filter((team) => team.city && team.name && team.conference);
        const withArtwork = await Promise.all(
          nbaTeams.map(async (team) => ({
            ...team,
            artwork: await getTeamArtwork(team.full_name),
          })),
        );

        if (!cancelled) {
          setTeams(withArtwork);
          setSource(result.source);
          setError('');
        }
      } catch {
        if (!cancelled) {
          setError('Non riesco a caricare le squadre. Controlla connessione e API key.');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadTeams();

    return () => {
      cancelled = true;
    };
  }, []);

  return { teams, source, loading, error };
}
