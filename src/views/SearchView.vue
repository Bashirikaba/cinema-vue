<script lang="ts" setup>
import { getMoviesByFilters } from '@/api/movies';
import type { Movie, MovieFiltersValue } from '@/api/types';
import MovieFilters from '@/components/movie/MovieFilters.vue';
import MovieList from '@/components/movie/MovieList.vue';
import { computed, ref, watch, type Ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const router = useRouter()
const route = useRoute()
const loading = ref(false)

const movieList: Ref<Movie[]> = ref([])

const movieFiltersValue = computed({
    get: () => ({
        ageRatingId: route.query.ageRatingId as string | undefined,
        genreId: route.query.genreId as string | undefined,
        title: route.query.title as string | undefined,
    }),
    set: (value: MovieFiltersValue) => {
        router.replace({
            query: {
                ...route.query,
                ageRatingId: value.ageRatingId,
                genreId: value.genreId,
                title: value.title || undefined,
            },
        }).catch(() => { })
    },
})

async function getMoviesWithFilters() {
    movieList.value = []
    loading.value = true
    movieList.value = await getMoviesByFilters(movieFiltersValue.value)
    loading.value = false
}

watch(movieFiltersValue, getMoviesWithFilters, {immediate: true})
</script>
<template>
    <movie-filters v-model="movieFiltersValue"></movie-filters>
    <hr>
    <movie-list v-model="movieList" :loading="loading"></movie-list>
</template>
