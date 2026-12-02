<script lang="ts" setup>
import { getMovies } from '@/api/movies';
import type { Movie } from '@/api/types';
import DateFilter from '@/components/common/DateFilter.vue';
import MovieCard from '@/components/movie/MovieCard.vue';
import MovieFilters from '@/components/movie/MovieFilters.vue';
import { onMounted, ref, type Ref } from 'vue';

const movieList: Ref<Movie[]> = ref([])

onMounted(async () => {
    movieList.value = await getMovies()
})
</script>
<template>
    <div class="d-flex flex-column">
        <movie-filters></movie-filters>
        <hr>
        <date-filter></date-filter>
    </div>
    <hr>
    <div class="d-flex flex-column gap-3 overflow-hidden">
        <movie-card v-for="movie in movieList" :key="movie.id" :movie="movie"></movie-card>
    </div>
</template>
