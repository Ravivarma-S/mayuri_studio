import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Proxy API calls to Spring Boot backend running on 8080
      '/booking': 'http://localhost:8080',
      '/contact': 'http://localhost:8080',
      '/ordered-bookings': 'http://localhost:8080',
      '/instance-booking': 'http://localhost:8080',
      '/admin': 'http://localhost:8080'
    }
  }
})
