// import시에 중괄호가 있으면, export된 여러항목 중 하나를 선택하여 import하는 경우
// import시에 중괄호가 없으면, default(대표요소)요소를 import하는 경우
import { createApp } from 'vue'
import App from './App.vue'
import { router } from './router';
import vuetify from './plugins/vuetify';

const app = createApp(App);
app.use(router);
app.use(vuetify)
app.mount('#app')