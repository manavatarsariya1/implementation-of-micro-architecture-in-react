import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { federation } from "@module-federation/vite";

export default defineConfig({
  // ⬇️ 1. ADD BASE PATH TO MATCH YOUR DEV PORT 
  base: 'http://localhost:3001/', 

  plugins: [
    react(),
    federation({
      name: 'cartApp',
      filename: 'remoteEntry.js',
      dts: false,
      exposes: {
        './Cart': './src/components/Cart.tsx',
      },
      shared: {
        react: { singleton: true, requiredVersion: '^19.2.6' },
        'react-dom': { singleton: true, requiredVersion: '^19.2.6' },
      },
    }),
  ],
  server: {
    port: 3001,
    cors: true,
    origin: 'http://localhost:3001', 
  },
});
