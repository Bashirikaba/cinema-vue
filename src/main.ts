import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import './assets/style.scss'
import 'bootstrap-icons/font/bootstrap-icons.css'
import { useDictionariesStore } from './stores/dictionariesStore.ts'

const app = createApp(App)

app.use(createPinia())
app.use(router)

await useDictionariesStore().loadDictionaries()

app.mount('#app')
