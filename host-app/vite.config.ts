import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { federation } from "@module-federation/vite";

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'hostApp',
      dts: false,
      remotes: {
        // ⬇️ 2. SPECIFY THE ENTRY TYPE OBJECT FORMAT
        cartApp: {
          type: 'module',
          entry: 'http://localhost:3001/remoteEntry.js',
        },
      },
      shared: {
        react: { singleton: true, requiredVersion: '^19.2.6' },
        'react-dom': { singleton: true, requiredVersion: '^19.2.6' },
      },
    }),
  ],
  server: {
    port: 3000,
  },
});
