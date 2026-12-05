import { createApp } from "vue";
import { createPinia } from "pinia";

import App from "./App.vue";

import "./assets/main.scss";

const app = createApp(App);

app.use(createPinia());

app.mount("#app");

// Makes Banter installable and shows a page when offline (public/sw.js)
if (import.meta.env.PROD && "serviceWorker" in navigator) {
  void navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`);
}
