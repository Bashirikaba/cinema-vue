<script setup lang="ts">
import type { Session } from '@/api/types';
import { useDictionariesStore } from '@/stores/dictionariesStore';

interface SessionCardProps {
    session: Session
}

const props = defineProps<SessionCardProps>()
const dictionaries = useDictionariesStore()

const hallName = dictionaries.halls.get(props.session.hallId)?.name
const time = new Date(props.session.datetime).toLocaleTimeString().substring(0, 5)
const date = new Date(props.session.datetime).toLocaleDateString().substring(0, 5)

</script>
<template>
    <button type="button"
        class="btn btn-dark border rounded-3 p-2 shadow-sm d-flex align-items-center flex-column flex-shrink-0 gap-1"
        style="width: 110px;">
        <div class="d-flex gap-2">
            <span class="fs-6">{{ date }}</span>
            <span class="fw-bold fs-6">{{ time }}</span>
        </div>
        <span class=" lh-1" style="font-size: 0.9rem;">{{ hallName }}</span>
    </button>
</template>