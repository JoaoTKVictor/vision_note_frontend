<script setup lang="ts">
import { Header, Sidebar, SignUpModal, LoginModal } from "@/components/index";
import { RouterView } from "vue-router";
import { useAuthStore } from "@/stores/index";

const authStore = useAuthStore();

async function handleLogin(payload: {
  email: string
  password: string
  rememberMe: boolean
}) {
  await authStore.login({
    email: payload.email,
    password: payload.password,
  });
}

async function handleSignUp(payload: {
    name: string,
    email: string,
    password: string,
}) {
    await authStore.signUp(payload);
}

async function handleForgotPassword(email: string) {
  console.log('Recuperação de senha:', email)
}
</script>

<template>
    <Header />
    <div class="container-side-main">
        <Sidebar />
        <RouterView />
    </div>
    <SignUpModal v-model="authStore.state.modalSignUp" @submit="handleSignUp" @login="authStore.state.modalSignUp = false; authStore.state.modalLogin = true" />
    <LoginModal v-model="authStore.state.modalLogin" @submit="handleLogin" @forgot-password="handleForgotPassword" @register="authStore.state.modalLogin = false; authStore.state.modalSignUp = true" />
</template>

<style scoped>
.container-side-main {
    display: flex;
}
</style>