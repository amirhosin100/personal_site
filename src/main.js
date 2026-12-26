import { createApp, createSSRApp } from 'vue'
import App from './App.vue'
import './styles/main.css'

const container = document.querySelector('#app')
const app = container.querySelector('main')
  ? createSSRApp(App)
  : createApp(App)

app.mount(container)
