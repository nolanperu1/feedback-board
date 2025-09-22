import { ref, onMounted, onUnmounted } from 'vue';
import { auth, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, GoogleAuthProvider, signInWithPopup, } from '@/firebaseConfig';

export function useAuth() {
  const user = ref(null);
  const loading = ref(true);
  const error = ref(null);

  const unsubscribe = auth.onAuthStateChanged(u => {
    user.value = u;
    loading.value = false;
  });

  onUnmounted(() => unsubscribe());

  const login = async (email, password) => {
    error.value = null;
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (e) {
      error.value = e.message;
    }
  };

  const register = async (email, password) => {
    error.value = null;
    try {
      await createUserWithEmailAndPassword(auth, email, password);
    } catch (e) {
      error.value = e.message;
    }
  };

  const logout = async () => {
    await signOut(auth);
  };

  const signInWithGoogle = async () => {
    error.value = null;
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
      // After a successful sign‑in the onAuthStateChanged listener
      // will update `user` automatically.
    } catch (e) {
      error.value = e.message;
    }
  };

  return { user, loading, error, login, register, logout, signInWithGoogle };
}
