// src/main.js
import { createApp } from 'vue';
import App from './App.vue';
import router from './router'; // Importa el router que configuraste

const app = createApp(App);

// IMPORTANTE: Debes usar el router ANTES de montar la aplicación
app.use(router);

app.mount('#app');