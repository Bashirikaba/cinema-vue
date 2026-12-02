<script setup lang="ts">
import type { Session } from '@/api/types';
import { useDictionariesStore } from '@/stores/dictionariesStore';

interface SessionCardProps {
session: Session
}

const props = defineProps<SessionCardProps>()
const dictionaries = useDictionariesStore()

const hallName = dictionaries.getHallById(props.session.hallId)?.name
const time = new Date(props.session.datetime).toLocaleTimeString().substring(0,5)

</script>
<template>
    <button type="button"
        class="btn btn-dark border rounded-3 p-2 shadow-sm d-flex flex-column align-items-center flex-shrink-0"
        style="width: 130px;">
        <div class="d-flex justify-content-between align-items-center w-100">
            <span class="text-success-emphasis">От {{ session.basePrice }} ₽</span>
            <span class="fw-bold fs-6 lh-1">{{ time }}</span>
        </div>
        <span class="fw-bold  mt-1" style="font-size: 0.75rem;">{{ hallName }}</span>
    </button>
</template>