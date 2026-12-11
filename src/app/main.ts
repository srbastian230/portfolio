import { createApp } from 'vue'
import App from '@/app/App.vue'
import { i18n } from '@/app/i18n'
import { vReveal } from '@/shared/directives/reveal'
import '@/app/styles.css'

createApp(App).use(i18n).directive('reveal', vReveal).mount('#app')
