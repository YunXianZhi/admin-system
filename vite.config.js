import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'
import VueSetupExtend from 'vite-plugin-vue-setup-extend'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    VueSetupExtend() // 支持setup语法糖中定义组件name
  ],
  resolve: {
    // 路径别名配置
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@components': path.resolve(__dirname, './src/components'),
      '@views': path.resolve(__dirname, './src/views'),
      '@styles': path.resolve(__dirname, './src/styles'),
      '@utils': path.resolve(__dirname, './src/utils')
    },
    extensions: ['.vue', '.js', '.jsx', '.json', '.scss']
  },
  server: {
    // 开发服务器配置
    port: 8080, // 端口号
    open: true, // 自动打开浏览器
    host: '0.0.0.0', // 允许局域网访问
    proxy: {
      // 接口代理配置
      '/api': {
        target: 'http://localhost:3000', // 后端接口地址
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '')
      }
    }
  },
  css: {
    // CSS配置
    preprocessorOptions: {
      scss: {
        // 全局SCSS变量文件
        additionalData: '@import "@/assets/styles/variables.scss";'
      }
    }
  },
  build: {
    // 打包配置
    outDir: 'dist', // 输出目录
    assetsDir: 'static', // 静态资源目录
    sourcemap: false, // 是否生成sourcemap
    rollupOptions: {
      // 打包优化：分割代码
      output: {
        chunkFileNames: 'js/[name]-[hash].js',
        entryFileNames: 'js/[name]-[hash].js',
        assetFileNames: '[ext]/[name]-[hash].[ext]'
      }
    }
  }
})