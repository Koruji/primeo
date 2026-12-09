// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  modules: ['@nuxt/fonts', '@nuxt/icon/module'],
  vite: {
    plugins: [tailwindcss()],
  },
  css: ['~/assets/css/main.css'],
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  runtimeConfig: {
    public: {
      // API base URL (contract: ../openapi.yaml). Defaults to the Prism mock;
      // set NUXT_PUBLIC_API_BASE=http://localhost:8080/api for the Spring Boot back end.
      apiBase: 'http://localhost:4010',
    },
  },
})
