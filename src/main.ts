import { createApp } from "vue";

import App from "./Root.vue";

import "./style.css";

import { VueQueryPlugin } from "@tanstack/vue-query";
import { WagmiPlugin } from "@wagmi/vue";
import { vueQueryOptions } from "./query";
import { config } from "./wagmi";

createApp(App)
    .use(WagmiPlugin, { config })
    .use(VueQueryPlugin, vueQueryOptions)
    .mount("#app");
