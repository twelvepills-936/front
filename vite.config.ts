import path from 'path'
import react from '@vitejs/plugin-react-swc'
import { defineConfig } from 'vite'
import mkcert from 'vite-plugin-mkcert'
import svgr from 'vite-plugin-svgr'
import tsconfigPaths from 'vite-tsconfig-paths'

// https://vitejs.dev/config/
export default defineConfig({
  base: '/',
  plugins: [
    // Allows using React dev server along with building a React application with Vite.
    // https://npmjs.com/package/@vitejs/plugin-react-swc
    react(),
    // Allows using the compilerOptions.paths property in tsconfig.json.
    // https://www.npmjs.com/package/vite-tsconfig-paths
    tsconfigPaths(),
    // Create a custom SSL certificate valid for the local machine.
    // https://www.npmjs.com/package/vite-plugin-mkcert
    // mkcert(), // Temporarily disabled for HTTP mode
    svgr({
      include: '**/*.svg',
    }),
  ],
  publicDir: './public',
  server: {
    // Exposes your dev server and makes it accessible for the devices in the same network.
    host: true,
    //uncomment this lines if u want to test your mini app on mobile with ngrok
    port: 3000,
    https: false as any,
    // Proxy API requests to backend server
    proxy: {
      '/api': {
        target: process.env.VITE_API_URL || 'http://localhost:5001',
        changeOrigin: true,
        secure: false,
        // Rewrite: remove /api prefix if backend doesn't expect it
        // rewrite: (path) => path.replace(/^\/api/, ''),
      },
    },
    // Enable HMR (Hot Module Replacement) for instant updates
    // Disable HMR client error logging to reduce console spam
    hmr: {
      protocol: 'ws',
      host: 'localhost', // Use localhost for HMR, will fallback gracefully
      port: 3000,
      clientPort: 3000,
    },
    // Watch for file changes
    watch: {
      usePolling: false,
      interval: 100,
    },
    // Disable caching headers for development
    headers: {
      'Cache-Control': 'no-cache, no-store, must-revalidate',
      'Pragma': 'no-cache',
      'Expires': '0',
    },
  },
  resolve: {
    alias: {
      '@images': path.resolve(__dirname, 'src', 'shared', 'assets', 'images'),
      '@scss': path.resolve(__dirname, 'src', 'shared', 'assets', 'style'),
      '@fonts': path.resolve(__dirname, 'src', 'shared', 'assets', 'fonts'),
    },
  },
})
