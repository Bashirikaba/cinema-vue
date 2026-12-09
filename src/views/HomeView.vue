<script lang="ts" setup>
import { getMoviesByIds } from '@/api/movies';
import { getSessions, getSessionsByDate } from '@/api/sessions';
import type { Movie, Session } from '@/api/types';
import DateFilter from '@/components/common/DateFilter.vue';
import MovieList from '@/components/movie/MovieList.vue';
import { todayIso } from '@/utils/datetime';
import { computed, onMounted, ref, watch, type Ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const router = useRouter()
const route = useRoute()
const loading = ref(false)

const availableDates = ref<string[]>([])
const movieList: Ref<Movie[]> = ref([])

const selectedDate = computed({
    get: () => (route.query.date as string) || todayIso(),
    set: (date: string) => {
        router.replace({ query: { date } }).catch(() => { })
    },
})

async function getMoviesForDay(date: string) {
    movieList.value = []
    loading.value = true
    const sessions = await getSessionsByDate(date)
    const movieIds = [...new Set(sessions.map(s => s.movieId))]

    if (!movieIds.length) {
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
    loading.value = false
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
        <date-filter v-model="selectedDate" :days="availableDates"></date-filter>
    </div>
    <hr>
    <movie-list v-model="movieList" :loading="loading"></movie-list>
</template>
