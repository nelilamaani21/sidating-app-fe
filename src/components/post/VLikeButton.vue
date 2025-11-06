<script setup lang="ts">
import { ref, computed } from 'vue'
import { usePostStore } from '@/stores/post/post.store'
import { getCurrentUser } from '@/lib/auth';

const props = defineProps<{
  postId: string
  currentUserId: string
  likes: string[]
}>()

const emit = defineEmits(['liked'])

const postStore = usePostStore()

// reactive data
const busy = ref(false)

// cari post dari store biar reaktif
const post = computed(() => postStore.posts.find(p => p.id === props.postId))

// status like & jumlah like
const liked = computed(() => post.value?.likes?.includes(props.currentUserId) ?? false)
const count = computed(() => post.value?.likes?.length ?? 0)

const handleLike = async () => {
  await postStore.likePost(props.postId)
  emit('liked')
}
</script>


<template>
  <button
    type="button"
    :aria-pressed="likes.includes(getCurrentUser()?.name!)"
    class="inline-flex items-center gap-1 rounded-md border px-2 py-1 text-sm transition"
    :class="likes.includes(getCurrentUser()?.name!)
      ? 'border-pink-600 text-pink-600 bg-pink-50 hover:bg-pink-100'
      : 'border-slate-300 text-slate-700 hover:bg-slate-50'"
    :disabled="busy"
    @click="handleLike"
  >
    <!-- Heart icon -->
    <svg v-if="likes.includes(getCurrentUser()?.name!)" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="h-4 w-4 fill-current">
      <path d="M12 21s-7.5-4.686-9.5-8.5C.817 9.38 2.29 6 5.5 6A4.5 4.5 0 0 1 12 8.25 4.5 4.5 0 0 1 18.5 6c3.21 0 4.683 3.38 3 6.5C19.5 16.314 12 21 12 21z"/>
    </svg>
    <svg v-else xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="h-4 w-4">
      <path fill="none" stroke="currentColor" stroke-width="1.7"
            d="M12 21s-7.5-4.686-9.5-8.5C.817 9.38 2.29 6 5.5 6A4.5 4.5 0 0 1 12 8.25 4.5 4.5 0 0 1 18.5 6c3.21 0 4.683 3.38 3 6.5C19.5 16.314 12 21 12 21z"/>
    </svg>

    <!-- Like count -->
    <span>{{ count }}</span>
  </button>
</template>

