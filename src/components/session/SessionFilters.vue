<script setup lang="ts">
import type { Dictionary, MovieFiltersValue } from '@/api/types'
import { useDictionariesStore } from '@/stores/dictionariesStore'
import DateFilter from '../common/DateFilter.vue';

const model = defineModel<MovieFiltersValue>({ required: true })

const dictionaries = useDictionariesStore()
const genres: Dictionary[] = [...dictionaries.genres.values()]
const ageRatings: Dictionary[] = [...dictionaries.ageRatings.values()]

let timer: number | null = null

function update(patch: Partial<MovieFiltersValue>) {
    model.value = { ...model.value, ...patch }
}

function onTitleInput(e: Event) {
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => { update({ title: (e.target as HTMLInputElement).value.trim() }) }, 400)
}

function onGenreChange(e: Event) {
    update({ genreId: (e.target as HTMLSelectElement).value })
}

function onAgeRatingChange(e: Event) {
    update({ ageRatingId: (e.target as HTMLSelectElement).value })
}

function reset() {
    model.value = { title: undefined, genreId: undefined, ageRatingId: undefined, date: undefined }
}
</script>

<template>
    <div class="d-flex justify-content-center">
        <div class="col-12 col-lg-5">
            <div class="d-flex flex-column gap-2">
                <input :value="model.title" type="text" class="form-control" id="movie-title"
                    placeholder="Введите название фильма" @input="onTitleInput">

                <div class="d-flex gap-2 flex-column flex-sm-row">
                    <div class="flex-grow-1">
                        <select :value="model.genreId" class="form-select" @change="onGenreChange">
                            <option value="" disabled>Выберите жанр</option>
                            <option v-for="g in genres" :key="g.id" :value="g.id">{{ g.name }}</option>
                        </select>
                    </div>
                    <div class="flex-grow-1">
                        <select :value="model.ageRatingId" class="form-select" @change="onAgeRatingChange">
                            <option value="" disabled>Выберите рейтинг</option>
                            <option v-for="a in ageRatings" :key="a.id" :value="a.id">{{ a.name }}</option>
                        </select>
                    </div>
                </div>

                <date-filter v-model="model.date"  @update:model-value="(iso) => update({ date: iso })"></date-filter>

                <button type="button" class="btn btn-secondary" @click="reset">
                    Сбросить фильтры
                </button>
            </div>
        </div>
    </div>
</template>