import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// These values are public Supabase project configuration (URL + publishable key).
// Vite only exposes VITE_ variables by default, while Vercel currently supplies
// the unprefixed names from .env. Vite requires envPrefix entries to be prefixes.
export default defineConfig({
  plugins: [react()],
  envPrefix: ['VITE_', 'SUPABASE_'],
});
