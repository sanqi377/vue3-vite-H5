import { createApp } from 'vue'
import router from './router'
import './flexible.js'
import './style.scss'
import App from './App.vue'

console.log('Main.js is running. flexible.js should set html font-size.');
createApp(App).use(router).mount('#app')
