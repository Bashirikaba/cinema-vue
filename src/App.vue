<script setup lang="ts">
import {  useRouter } from 'vue-router';

const router = useRouter()
</script>

<template>
    <div class="d-grid min-vh-100" style="grid-template-rows: auto 1fr auto; min-width: 0;">
        <header class="sticky-top px-5 py-3 lh-sm bg-body">
                <button class="btn btn-link p-0 company-name" @click="router.push('/sessions')">CINEMA-VUE</button>
        </header>
        <main class="px-5" style="min-width: 0;">
            <RouterView></RouterView>
        </main>
        <footer class="px-5 bg-body">
            <div class="d-flex flex-column align-items-center justify-content-center py-3 lh-sm">
                <button class="btn btn-link p-0 company-name" @click="router.push('/')">CINEMA-VUE</button>
                <div>© 2026</div>
            </div>
        </footer>
    </div>
</template>

<style scoped>
.company-name {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    font-size: 2rem;
    font-weight: 800;
    text-decoration: none;
    line-height: 1;
}
</style>
