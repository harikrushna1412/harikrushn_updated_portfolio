import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // Honour PORT so the preview runner can assign a free port.
    port: Number(process.env.PORT) || 5173,
  },
});
