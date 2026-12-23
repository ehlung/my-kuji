import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// 상대 경로로 빌드하면 GitHub Pages의 하위 주소(/my-kuji/)와 루트 주소에서 모두 열린다.
export default defineConfig({ base: './', plugins: [react()] })
