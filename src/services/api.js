import axios from 'axios';
import { fallbackPlayers, fallbackTeams } from './fallbackData';

const ballDontLie = axios.create({
  baseURL: 'https://api.balldontlie.io/v1',
});

const sportsDbKey = import.meta.env.VITE_THESPORTSDB_API_KEY || '3';
const sportsDb = axios.create({
  baseURL: `https://www.thesportsdb.com/api/v1/json/${sportsDbKey}`,
});

const apiKey = import.meta.env.VITE_BALLDONTLIE_API_KEY;

ballDontLie.interceptors.request.use((config) => {
  if (apiKey) {
    config.headers.Authorization = apiKey;
  }
  return config;
});

function apiUnavailable(error) {
  return error?.response?.status === 401 || error?.code === 'ERR_NETWORK' || !apiKey;
}

function imageFallback(label) {
  return `https://placehold.co/600x600/111827/f8fafc?text=${encodeURIComponent(label)}`;
}

export async function getTeams() {
  try {
    const response = await ballDontLie.get('/teams');
    return { data: response.data.data, source: 'balldontlie' };
  } catch (error) {
    if (apiUnavailable(error)) {
      return { data: fallbackTeams, source: 'demo' };
    }
    throw error;
  }
}

export async function getTeam(id) {
  try {
    const response = await ballDontLie.get(`/teams/${id}`);
    return { data: response.data.data, source: 'balldontlie' };
  } catch (error) {
    if (apiUnavailable(error)) {
      return { data: fallbackTeams.find((team) => String(team.id) === String(id)), source: 'demo' };
    }
    throw error;
  }
}

export async function getPlayersByTeam(teamId, cursor) {
  try {
    const params = { per_page: 100, 'team_ids[]': teamId };
    if (cursor) params.cursor = cursor;
    const response = await ballDontLie.get('/players', { params });
    return {
      data: response.data.data,
      meta: response.data.meta,
      source: 'balldontlie',
    };
  } catch (error) {
    if (apiUnavailable(error)) {
      return {
        data: fallbackPlayers.filter((player) => String(player.team?.id) === String(teamId)),
        meta: {},
        source: 'demo',
      };
    }
    throw error;
  }
}

export async function searchPlayers(query) {
  try {
    const response = await ballDontLie.get('/players', {
      params: { search: query, per_page: 25 },
    });
    return { data: response.data.data, source: 'balldontlie' };
  } catch (error) {
    if (apiUnavailable(error)) {
      const normalized = query.trim().toLowerCase();
      return {
        data: fallbackPlayers.filter((player) =>
          `${player.first_name} ${player.last_name}`.toLowerCase().includes(normalized),
        ),
        source: 'demo',
      };
    }
    throw error;
  }
}

export async function getPlayer(id) {
  try {
    const response = await ballDontLie.get(`/players/${id}`);
    return { data: response.data.data, source: 'balldontlie' };
  } catch (error) {
    if (apiUnavailable(error)) {
      return { data: fallbackPlayers.find((player) => String(player.id) === String(id)), source: 'demo' };
    }
    throw error;
  }
}

export async function getPlayerSeasonAverage(playerId, season = 2024) {
  try {
    const response = await ballDontLie.get('/season_averages', {
      params: { season, 'player_ids[]': playerId },
    });
    return { data: response.data.data?.[0] || null, source: 'balldontlie' };
  } catch {
    return { data: null, source: 'unavailable' };
  }
}

export async function getTeamArtwork(teamName) {
  try {
    const response = await sportsDb.get('/searchteams.php', {
      params: { t: teamName },
    });
    const team = response.data.teams?.[0];
    return {
      badge: team?.strBadge || imageFallback(teamName),
      banner: team?.strFanart1 || team?.strBanner || null,
      description: team?.strDescriptionEN || null,
      stadium: team?.strStadium || null,
      website: team?.strWebsite || null,
    };
  } catch {
    return {
      badge: imageFallback(teamName),
      banner: null,
      description: null,
      stadium: null,
      website: null,
    };
  }
}

export async function getPlayerArtwork(playerName) {
  try {
    const response = await sportsDb.get('/searchplayers.php', {
      params: { p: playerName },
    });
    const player = response.data.player?.find((item) => item.strSport === 'Basketball') || response.data.player?.[0];
    return {
      photo: player?.strCutout || player?.strThumb || imageFallback(playerName),
      description: player?.strDescriptionEN || null,
    };
  } catch {
    return {
      photo: imageFallback(playerName),
      description: null,
    };
  }
}
