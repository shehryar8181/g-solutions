import './assets/main.css'
import CommonButton from './components/CommonButton.vue'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import vLetterAnimate from './directive/vLetterAnimate'

const app = createApp(App)

app.use(router);

app.mount('#app');

app.directive("letter-animate", vLetterAnimate);