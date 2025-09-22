import { ref, onMounted, onUnmounted } from 'vue';
import { db, collection, addDoc, query, orderBy, onSnapshot, serverTimestamp, doc, updateDoc, increment, } from '@/firebaseConfig';

export function useFeedback() {
  const feedbacks = ref([]);
  const loading = ref(true);
  const error = ref(null);
  const unsub = ref(null);

  // Subscribe to real‑time updates
  const startListener = () => {
    const q = query(collection(db, 'feedback'), orderBy('createdAt', 'desc'));
    unsub.value = onSnapshot(
      q,
      snap => {
        feedbacks.value = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        loading.value = false;
      },
      err => {
        error.value = err.message;
        loading.value = false;
      }
    );
  };

  const stopListener = () => {
    if (unsub.value) unsub.value();
  };

  const addFeedback = async (title, text, uid, displayName) => {
    error.value = null;
    try {
      await addDoc(collection(db, 'feedback'), {
        title,
        text,
        uid,
        author: displayName || 'Anonymous',
        createdAt: serverTimestamp(),
        likes: 0,
      });
    } catch (e) {
      error.value = e.message;
    }
  };

  // simple “like” increment
  const likeFeedback = async (id, currentLikes) => {
    try {
      const feedbackDocRef = doc(db, 'feedback', id);
      await updateDoc(feedbackDocRef, {
        likes: increment(1),
      });
    } catch (e) {
      console.error('Like failed:', e);
      error.value = e.message;
    }
  };

  onMounted(startListener);
  onUnmounted(stopListener);

  return { feedbacks, loading, error, addFeedback, likeFeedback };
}
