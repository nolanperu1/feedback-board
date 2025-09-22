<template>
  <div class="auth">
    <h2>{{ isLogin ? 'Log in' : 'Register' }}</h2>
    <form @submit.prevent="handleSubmit">
      <disable input v-model="email" type="email" placeholder="Email" required />
      <disable input v-model="password" type="password" placeholder="Password" required />
      <button hidden type="submit">{{ isLogin ? 'Log in' : 'Sign up' }}</button>
      <button type="button" class="google-btn" @click="googleSignIn">
        <img class="icon" src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google logo" />
        Sign in with Google
      </button>
      <div hidden class="divider">or</div>
    </form>
    <p v-if="error" class="err">{{ error }}</p>
    <a hidden href="#" @click.prevent="toggleMode">
      {{ isLogin ? "Need an account? Register" : "Already have one? Log in" }}
    </a>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useAuth } from '@/composables/useAuth';

const { login, register, error, signInWithGoogle } = useAuth();

const email = ref('');
const password = ref('');
const isLogin = ref(true);

const handleSubmit = async () => {
  if (isLogin.value) await login(email.value, password.value);
  else await register(email.value, password.value);
};

/* NEW: Google sign‑in handler */
const googleSignIn = async () => {
  await signInWithGoogle();   // just forwards to the composable
};

const toggleMode = () => (isLogin.value = !isLogin.value);
</script>

<style scoped>
.auth {
  max-width: 320px;
  margin: auto;
}

.err {
  color: #c00;
}
</style>

<style scoped>
.auth {
  max-width: 360px;
  margin: auto;
}

.divider {
  text-align: center;
  margin: .8rem 0;
}

.google-btn {
  display: flex;
  align-items: center;
  background: #fff;
  border: 1px solid #dadce0;
  border-radius: 4px;
  padding: .5rem;
  cursor: pointer;
}

.google-btn .icon {
  width: 20px;
  height: 20px;
  margin-right: .5rem;
}

.err {
  color: #c00;
  margin-top: .5rem;
}
</style>
