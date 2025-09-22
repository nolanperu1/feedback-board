// src/composables/useLike.ts
import { doc, runTransaction, serverTimestamp } from 'firebase/firestore';
import { db, auth } from '@/firebaseConfig';
import { onAuthStateChanged } from 'firebase/auth';
import { ref } from 'vue';

// Reactive reference to the current UID (updates when auth changes)
export const currentUid = ref;
onAuthStateChanged(auth, u => (currentUid.value = u?.uid ?? null));

/**
 * Toggle like for a given feedback document.
 * @param postId  Firestore document ID of the feedback post
 * @returns {Promise<boolean>}  true if the post is now liked, false otherwise
 */
export async function toggleLike(postId) {
  const uid = currentUid.value;
  if (!uid) throw new Error('User not authenticated');

  const postRef = doc(db, 'feedback', postId);

  const newLikedState = await runTransaction(db, async transaction => {
    const snap = await transaction.get(postRef);
    if (!snap.exists()) throw new Error('Post not found');

    const data = snap.data();

    const likesMap = data.likesMap ?? {};
    const alreadyLiked = !!likesMap[uid];

    if (alreadyLiked) {
      // User wants to UNLIKE
      delete likesMap[uid];
      transaction.update(postRef, {
        likes: (data.likes ?? 0) - 1,
        likesMap,
      });
      return false; // now un‑liked
    } else {
      // User wants to LIKE
      likesMap[uid] = true;
      transaction.update(postRef, {
        likes: (data.likes ?? 0) + 1,
        likesMap,
      });
      return true; // now liked
    }
  });

  return newLikedState;
}

/**
 * Helper to quickly know if the current user already liked a post.
 */
export function userHasLiked(postData, uid) {
  if (!uid) return false;
  const map = postData?.likesMap ?? {};
  return !!map[uid];
}
