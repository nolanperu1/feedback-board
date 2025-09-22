<template>
  <div id="app">
    <header id="site-header">
      <h1>Vue + Firebase Feedback Demo
        <button v-if="user" @click="logout">Logout ({{ user.email }})</button>
      </h1>

    </header>

    <main>
      <AuthForm v-if="!user" />
      <FeedbackBoard v-else />
    </main>
  </div>
</template>

<script setup>
import { useAuth } from '@/composables/useAuth';
import AuthForm from '@/components/AuthForm.vue';
import FeedbackBoard from '@/components/FeedbackBoard.vue';

const { user, logout } = useAuth();
</script>

<style>
#app {
  font-family: Arial, sans-serif;
  padding: 1rem;
}

header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
