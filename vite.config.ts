import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// `npm run dev -- --host 0.0.0.0 --port 7100` forwards host/port flags straight to Vite.
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
  },
});
