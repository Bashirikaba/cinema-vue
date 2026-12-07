<script lang="ts" setup>
import { getMoviesByIds } from '@/api/movies';
import { getSessions, getSessionsByDate } from '@/api/sessions';
import type { Movie, Session } from '@/api/types';
import DateFilter from '@/components/common/DateFilter.vue';
import LoadingSpinner from '@/components/common/LoadingSpinner.vue';
import MovieCard from '@/components/movie/MovieCard.vue';
import MovieFilters from '@/components/movie/MovieFilters.vue';
import { todayIso } from '@/utils/datetime';
import { computed, onMounted, ref, watch, type Ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const router = useRouter()
const route = useRoute()
const loading = ref(false)
const error = ref<string | null>(null)

const availableDates = ref<string[]>([])
const movieList: Ref<Movie[]> = ref([])

const selectedDate = computed({
    get: () => (route.query.date as string) || todayIso(),
    set: (iso: string) => {
        router.replace({ query: { ...route.query, date: iso } }).catch(() => { })
    },
})

async function getMoviesForDay(date: string) {
    const sessions = await getSessionsByDate(date)
    const movieIds = [...new Set(sessions.map(s => s.movieId))]

    if (!movieIds.length) {
        movieList.value = []
        return
    }

    const movies = await getMoviesByIds(movieIds)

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
}

async function getAvailableDays() {
    availableDates.value = [...new Set((await getSessions()).map(s => s.datetime.split('T')[0]!))]
    
    // Если в доступных датах нет сегодня, взять первую из доступных по умолчанию
    if (!availableDates.value.includes(selectedDate.value)) {
        selectedDate.value = availableDates.value[0]!
    }
}

onMounted(async () => { await getAvailableDays() })
watch(selectedDate, async (date) => await getMoviesForDay(date), { immediate: true })
</script>
<template>
    <div class="d-flex flex-column">
        <movie-filters></movie-filters>
        <hr>
        <date-filter v-model="selectedDate" :days="availableDates"></date-filter>
    </div>
    <hr>
    <div class="d-flex flex-column gap-3 overflow-hidden align-items-center">
        <div v-if="loading" class="mt-5"><loading-spinner></loading-spinner></div>
        <div v-else-if="error" class="fw-medium fs-5 text-danger-emphasis mt-5">Ошибка: {{ error }}</div>
        <div v-else-if="!movieList.length" class="fw-bold fs-4 mt-5"> Фильмы не найдены </div>
        <movie-card v-for="movie in movieList" :key="movie.id" :movie="movie"></movie-card>
    </div>
</template>
