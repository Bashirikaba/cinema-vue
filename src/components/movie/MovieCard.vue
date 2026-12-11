<script setup lang="ts">
import type { Movie } from '@/api/types.ts';
import SessionCard from '../session/SessionCard.vue';
import { useDictionariesStore } from '@/stores/dictionariesStore.ts';
interface MovieCardProps {
    movie: Movie
}

const props = defineProps<MovieCardProps>()
const dictionaries = useDictionariesStore()

const ageRating = dictionaries.ageRatings.get(props.movie.ageRatingId)?.name
const genre = dictionaries.genres.get(props.movie.genreId)?.name
const director = dictionaries.directors.get(props.movie.directorId)?.name
</script>
<template>
    <div>
        <div class="d-flex gap-3">
            <div class="w-25">
                <img class="mx-auto object-fit-cover w-100" :src="movie.posterUrl" :alt="movie.title">
            </div>
            <div class="w-75 d-flex flex-column gap-2">
                <p class="lh-1 mb-0 text-uppercase fw-bolder fs-1 text-decoration-none">{{ movie.title }}</p>
                <p class="mb-0">{{ movie.synopsis }}</p>
                <div class="d-flex gap-3">
                    <p class="mb-0">
                        <span>{{ ageRating }}</span>
                        <span class="divider-dot"></span>
                        <span>{{ genre }}</span>
                        <span class="divider-dot"></span>
                        <span>{{ director }}</span>
                    </p>
                </div>
                <div v-if="movie.sessions.length > 0" class="d-flex gap-3 overflow-x-scroll scroll-hidden mt-auto">
                    <session-card v-for="session in movie.sessions" :key="session.id" :session="session"></session-card>
                </div>
                <div v-else class="border rounded-3 p-2 mt-auto">нет сессий</div>
            </div>
        </div>
    </div>
</template>