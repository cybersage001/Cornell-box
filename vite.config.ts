import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' 让构建产物可以在任意子路径下部署（GitHub Pages 项目页、静态托管等）
export default defineConfig({
  base: './',
  plugins: [react()],
});
