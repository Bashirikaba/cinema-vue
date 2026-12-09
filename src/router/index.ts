import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: "/",
            component: async () => await import("../views/HomeView.vue"),
        },
        {
            path: "/search",
            component: async () => await import("../views/SearchView.vue"),
        },
    ],
});

export default router;
