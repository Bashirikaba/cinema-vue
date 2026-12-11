import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path:'/',
            redirect: '/sessions'
        },
        {
            path: "/sessions",
            name: 'sessions',
            component: async () => await import("../views/SessionsView.vue"),
        },

    ],
});

export default router;
