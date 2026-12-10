import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  // Default to the deployed Render backend; override VITE_BACKEND_TARGET for local Django
  const backendTarget = env.VITE_BACKEND_TARGET || 'https://jobcrest-rjbx.onrender.com'
  const isHttps = backendTarget.startsWith('https://')

  return {
    plugins: [react()],
    server: {
      port: 5173,
      host: true,
      proxy: {
        '/api': {
          target: backendTarget,
          changeOrigin: true,
          secure: isHttps,
        },
        '/media': {
          target: backendTarget,
          changeOrigin: true,
          secure: isHttps,
        }
      }
    }
  }
})
