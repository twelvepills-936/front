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
    mkcert(),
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
  },
  resolve: {
    alias: {
      '@images': path.resolve(__dirname, 'src', 'shared', 'assets', 'images'),
      '@scss': path.resolve(__dirname, 'src', 'shared', 'assets', 'style'),
      '@fonts': path.resolve(__dirname, 'src', 'shared', 'assets', 'fonts'),
    },
  },
})
