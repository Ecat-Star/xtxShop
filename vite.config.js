import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'
import ElementPlus from 'unplugin-element-plus/vite' // 官方文档推荐的插件

export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
    AutoImport({
      resolvers: [ElementPlusResolver()], // 自动导入API，无需改
    }),
    Components({
      resolvers: [
        // 1. 核心：按官方文档，开启sass样式导入（必须写"sass"，不是scss）
        ElementPlusResolver({ importStyle: 'sass' }),
      ],
    }),
    // 2. 官方文档：保留插件并开启useSource，解析Sass源文件
    ElementPlus({
      useSource: true,
    }),
  ],
  resolve: {
    alias: {
      // 3. 和官方文档1:1匹配，别名设为 ~/ 指向src（关键，避免路径解析问题）
      '~/': fileURLToPath(new URL('./src/', import.meta.url)),
      // 原有的@/可以保留，不冲突，方便你自己写代码用
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        // 4. 官方文档核心：自动注入SCSS变量文件，和别名匹配为 ~/
        // 核心：用 fileURLToPath 生成绝对路径，替代 ~/ 别名
        additionalData: `@use '${fileURLToPath(new URL('./src/styles/element/index.scss', import.meta.url)).replace(/\\/g, '/')}' as *;`,
      },
    },
  },
})
