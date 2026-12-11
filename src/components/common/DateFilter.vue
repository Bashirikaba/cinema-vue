<script setup lang="ts">
import { getSessions } from '@/api/sessions';
import type { WeekDate } from '@/types';
import { addDaysISO, dayAndMonth, todayIso, weekdayRu } from '@/utils/datetime';
import { computed, onMounted, ref } from 'vue';

interface DateFilterProps {
    modelValue: string | undefined
}

const props = defineProps<DateFilterProps>()
const emit = defineEmits<{ (e: 'update:modelValue', value: string): void }>()

const today = todayIso()
const availableDates = ref<string[]>([])

// Формирование дней к отображению на кнопки 
const weekDates = computed<WeekDate[]>(() =>
    availableDates.value.map(iso => {
        const dayMonth = dayAndMonth(iso)
        let label: string
        if (iso === today) label = 'Сегодня'
        else if (iso === addDaysISO(today, 1)) label = 'Завтра'
        else label = `${dayMonth}, ${weekdayRu(iso)}`
        return { iso, label, dayMonth }
    })
)

function select(iso: string) {
    if (iso !== props.modelValue) emit('update:modelValue', iso)
}

async function getAvailableDays() {
    availableDates.value = [...new Set((await getSessions()).map(s => s.datetime.split('T')[0]!))]
}

onMounted(async () => {
    await getAvailableDays()
})
</script>
<template>
    <div class="d-flex gap-3 overflow-x-scroll scroll-hidden">
        <button v-for="day in weekDates" :key="day.iso" @click="select(day.iso)" class="btn d-flex flex-shrink-0"
            :class="day.iso === modelValue ? 'btn-light' : 'btn-secondary'">
            {{ day.label }} </button>
    </div>
</template>