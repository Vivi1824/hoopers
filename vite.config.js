import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { loadEnv } from 'vite';
import { cwd } from 'node:process';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, cwd(), '');

  const ballDontLieKey = env.VITE_BALLDONTLIE_API_KEY || env.BALLDONTLIE_API_KEY || '';
  const sportsDbKey = env.VITE_THESPORTSDB_API_KEY || env.THESPORTSDB_API_KEY || '3';

  return {
    plugins: [react({ jsxRuntime: 'automatic' })],
    define: {
      'import.meta.env.VITE_BALLDONTLIE_API_KEY': JSON.stringify(ballDontLieKey),
      'import.meta.env.VITE_THESPORTSDB_API_KEY': JSON.stringify(sportsDbKey),
    },
  };
});
