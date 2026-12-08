<script setup lang="ts">
import { useAuthStore } from '@/stores/index';

const authStore = useAuthStore();
</script>

<template>
    <button class="btn-sign-up" @click="authStore.state.modalSignUp = true">
        Criar conta
    </button>
</template>

<style scoped>
.btn-sign-up {
    background-color: var(--second-color-theme);
    color: var(--third-text);
    font-family: var(--font-principal);
    font-size: var(--fs);
    font-weight: 700;
    padding: 0.5rem 1rem;
    border: none;
    border-radius: 20px;
    transition: .5s;
    cursor: pointer;
}

.btn-sign-up:hover {
    background-color: var(--hover-new-note);
}
</style>