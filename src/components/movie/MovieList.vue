<script lang="ts" setup>
import type { Movie } from '@/api/types';
import LoadingSpinner from '@/components/common/LoadingSpinner.vue';
import MovieCard from '@/components/movie/MovieCard.vue';

interface MovieListProps {
    modelValue: Movie[]
    loading: boolean
}

defineProps<MovieListProps>()
</script>
<template>
    <div class="d-flex flex-column gap-3 overflow-hidden align-items-center">
        <div v-if="loading" class="mt-5"><loading-spinner></loading-spinner></div>
        <div v-else-if="!modelValue.length" class="fw-bold fs-4 mt-5"> Фильмы не найдены </div>
        <movie-card v-for="movie in modelValue" :key="movie.id" :movie="movie"></movie-card>
    </div>
</template>
