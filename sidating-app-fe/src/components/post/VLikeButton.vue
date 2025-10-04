<script setup lang="ts">
import { ref, watchEffect } from 'vue'
import { postService } from '@/services/post.service'

const props = defineProps<{ postId: string; currentUserId: string }>()

// sinkronkan status awal dari service
const liked = ref(false)
const count = ref(0)
watchEffect(() => {
  const p = postService.getPost(props.postId)
  liked.value = !!p?.likes.includes(props.currentUserId)
  count.value = p?.likes.length ?? 0
})

const busy = ref(false)
const toggle = () => {
  if (busy.value) return
  busy.value = true

  const p = postService.getPost(props.postId)
  if (!p) { busy.value = false; return }

  if (liked.value) {
    // unlike (service belum ada method, jadi edit array langsung)
    p.likes = p.likes.filter(u => u !== props.currentUserId)
    liked.value = false
    count.value = p.likes.length
  } else {
    // like via service
    postService.likePost(props.postId, props.currentUserId)
    liked.value = true
    count.value = p.likes.length
  }

  busy.value = false
}
</script>

<template>
  <button
    type="button"
    :aria-pressed="liked"
    class="inline-flex items-center gap-1 rounded-md border px-2 py-1 text-sm transition"
    :class="liked
      ? 'border-pink-600 text-pink-600 bg-pink-50 hover:bg-pink-100'
      : 'border-slate-300 text-slate-700 hover:bg-slate-50'"
    :disabled="busy"
    @click="toggle"
  >
    <!-- Heart icon -->
    <svg v-if="liked" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="h-4 w-4 fill-current">
      <path d="M12 21s-7.5-4.686-9.5-8.5C.817 9.38 2.29 6 5.5 6A4.5 4.5 0 0 1 12 8.25 4.5 4.5 0 0 1 18.5 6c3.21 0 4.683 3.38 3 6.5C19.5 16.314 12 21 12 21z"/>
    </svg>
    <svg v-else xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="h-4 w-4">
      <path fill="none" stroke="currentColor" stroke-width="1.7"
            d="M12 21s-7.5-4.686-9.5-8.5C.817 9.38 2.29 6 5.5 6A4.5 4.5 0 0 1 12 8.25 4.5 4.5 0 0 1 18.5 6c3.21 0 4.683 3.38 3 6.5C19.5 16.314 12 21 12 21z"/>
    </svg>

    <!-- count -->
    <span>{{ count }}</span>
  </button>
</template>
