import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' => روی هر آدرس گیت‌هاب پیجز کار می‌کند
export default defineConfig({ base: './', plugins: [react()] })