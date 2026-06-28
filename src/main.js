import 'bootstrap/dist/css/bootstrap.min.css';
import { createApp } from 'vue';

import App from './App.vue';
//import App from './lectures/4/App_CompositionAPI.vue';
//import App from './lectures/7/App_reactive.vue';
//import App from './lectures/7/App_ref_object_array.vue';
// import App from './lectures/7/App_ref_object_array.vue';

const app = createApp(App);

// app.component('AppCard', AppCard);

app.provide('app-message', 'app message 입니다');
//
app.config.globalProperties.msg = 'hello';
app.provide('msg', 'hello msg');
app.mount('#app');
import 'bootstrap/dist/js/bootstrap.js';
