import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { imgLazyPlugin } from './directives'
import { componentPlugin } from './components/Index'

import App from './App.vue'
import router from './router'
import '@/styles/common.scss'

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(imgLazyPlugin)
app.mount('#app')
app.use(componentPlugin)
