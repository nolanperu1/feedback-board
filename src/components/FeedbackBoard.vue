<template>
  <section class="board">
    <h2>Public Feedback</h2>

    <!-- New feedback form -->
    <form @submit.prevent="postFeedback" class="new-post">
      <textarea v-model="newTitle" rows="1" placeholder="Title your post" required></textarea>
      <textarea v-model="newText" rows="3" placeholder="Share something…" required></textarea>
      <button type="submit">Post</button>
    </form>

    <!-- List of posts -->
    <div v-if="loading">Loading…</div>
    <div v-else>
      <article v-for="fb in feedbacks" :key="fb.id" class="post">
        <p><strong>{{ fb.author }}:</strong> {{ fb.title }} <br> {{ fb.text }}</p>
        <small>{{ formatDate(fb.createdAt?.seconds) }}</small>
        <button @click="handleLike(fb)" class="like-btn" :class="{ liked: userHasLiked(fb, user.uid) }">
          👍 {{ fb.likes }}
        </button>
      </article>
    </div>

    <p v-if="error" class="err">{{ error }}</p>
  </section>
</template>

<script setup>
import { ref } from 'vue';
import { useAuth } from '@/composables/useAuth';
import { useFeedback } from '@/composables/useFeedback';
import { toggleLike, userHasLiked } from '@/composables/useLike';

const { user } = useAuth();
const { feedbacks, loading, error, addFeedback } = useFeedback();

const newTitle = ref('');
const newText = ref('');

const postFeedback = async () => {
  if (!newText.value.trim() || !newTitle.value.trim()) return;
  await addFeedback(newTitle.value, newText.value, user.value?.uid, user.value?.displayName);
  newTitle.value = '';
  newText.value = '';
};

async function handleLike(post) {
  try {
    const newState = await toggleLike(post.id);
    post.liked = newState;
  } catch (e) {
    console.error('Like error:', e);
  }
}

const formatDate = seconds => {
  if (!seconds) return '';
  return new Date(seconds * 1000).toLocaleString();
};
</script>

<style scoped>
.board {
  max-width: 600px;
  margin: auto;
}

.new-post textarea {
  width: 100%;
}

.post {
  border-bottom: 1px solid #ddd;
  padding: .5rem 0;
}

.err {
  color: #c00;
}
</style>
