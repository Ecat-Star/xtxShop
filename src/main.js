import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { imgLazyPlugin } from './directives'
import { componentPlugin } from './components/Index'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'

// 只创建一次 Pinia 实例
const pinia = createPinia()
// 给这个实例注册持久化插件
pinia.use(piniaPluginPersistedstate)

import App from './App.vue'
import router from './router'
import '@/styles/common.scss'

const app = createApp(App)

// 只注册这一个 Pinia 实例（删除多余的 createPinia() 调用）
app.use(pinia)
app.use(router)
app.use(imgLazyPlugin)
app.use(componentPlugin) // 建议把 mount 放在所有插件注册完成后
app.mount('#app')
