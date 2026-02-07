import {createApp} from 'vue'
import i18n from "./localission/language.js"
import './style.css'
import App from './App.vue'
import router from './router/index.js'
import {createPinia} from 'pinia'



const pinia = createPinia()


const app = createApp(App)
app.use(i18n)
app.use(router)
app.use(pinia)
app.mount('#app')
