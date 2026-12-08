<script setup lang="ts">
import { useAuthStore } from '@/stores';

const authStore = useAuthStore();
</script>

<template>
    <span class="btn-sign-in" @click="authStore.state.modalLogin = true">
        Log in
    </span>
</template>

<style scoped>
.btn-sign-in {
    font-family: var(--font-principal);
    color: var(--text);
    font-size: var(--fs);
    font-weight: 700;
    transition: .3s;
    cursor: pointer;
}

.btn-sign-in:hover {
    color: var(--second-color-theme);
}
</style>