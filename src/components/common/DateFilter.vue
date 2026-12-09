<script setup lang="ts">
import type { WeekDate } from '@/types';
import { addDaysISO, dayAndMonth, todayIso, weekdayRu } from '@/utils/datetime';
import { computed } from 'vue';

interface DateFilterProps {
    modelValue: string
    days: string[]
}

const props = defineProps<DateFilterProps>()
const emit = defineEmits<{ (e: 'update:modelValue', value: string): void }>()

const today = todayIso()

// Формирование дней к отображению на кнопки 
const weekDates = computed<WeekDate[]>(() => 
    props.days.map(iso => {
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
</script>
<template>
    <div class="d-flex gap-3 overflow-x-scroll scroll-hidden">
        <button v-for="day in weekDates" :key="day.iso" @click="select(day.iso)" class="btn d-flex flex-shrink-0"
            :class="day.iso === modelValue ? 'btn-light' : 'btn-secondary'">
            {{ day.label }} </button>
    </div>
</template>