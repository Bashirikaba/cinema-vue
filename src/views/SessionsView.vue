<script lang="ts" setup>
import { getMoviesByFilters } from '@/api/movies';
import { getSessions, getSessionsByDate } from '@/api/sessions';
import type { Movie, MovieFiltersValue, Session } from '@/api/types';
import SessionFilters from '@/components/session/SessionFilters.vue';
import MovieList from '@/components/movie/MovieList.vue';
import { computed, onMounted, ref, watch, type Ref } from 'vue';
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
        date: route.query.date as string | undefined,
    }),
    set: (value: MovieFiltersValue) => {
        router.replace({
            query: {
                ...route.query,
                ageRatingId: value.ageRatingId,
                genreId: value.genreId,
                title: value.title || undefined,
                date: value.date
            },
        }).catch(() => { })
    },
})

async function getMoviesWithFilters() {
    movieList.value = []
    loading.value = true

    let sessions: Session[] = []
    let movieIds: string[] | undefined

    if (movieFiltersValue.value.date) {
        sessions = await getSessionsByDate(movieFiltersValue.value.date)
        movieIds = [...new Set(sessions.map(s => s.movieId))]
        if (!movieIds.length) return
    } else {
        sessions = await getSessions()
    }

    const movies = await getMoviesByFilters(movieFiltersValue.value, movieIds)

    // Сессии готовятся пихаться к своим фильмам
    const sessionsByMovie = new Map<string, Session[]>()
    for (const s of sessions) {
        if (!sessionsByMovie.has(s.movieId)) sessionsByMovie.set(s.movieId, [])
        sessionsByMovie.get(s.movieId)!.push(s)
    }

    // Сессии пихаются к своим фильмам
    movieList.value = movies.map(m => ({
        ...m,
        sessions: (sessionsByMovie.get(m.id) ?? []).sort(
            (a, b) => new Date(a.datetime).getTime() - new Date(b.datetime).getTime()
        ),
    }))

    movieList.value.sort((a, b) => {
        if (b.sessions.length > 0 && a.sessions.length > 0) {
            return new Date(a.sessions[0]!.datetime).getTime() - new Date(b.sessions[0]!.datetime).getTime()
        } else {
            return b.sessions.length - a.sessions.length
        }
    })

    loading.value = false
}

watch(movieFiltersValue, getMoviesWithFilters, { immediate: true })
</script>
<template>
    <session-filters v-model="movieFiltersValue"></session-filters>
    <hr>
    <movie-list v-model="movieList" :loading="loading"></movie-list>
</template>
