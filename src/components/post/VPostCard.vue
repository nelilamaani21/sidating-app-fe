<script setup lang="ts">
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import type { Post } from '@/interfaces/post.interface'
import VLikeButton from '@/components/post/VLikeButton.vue'
import VDeletePostButton from '@/components/post/VDeletePostButton.vue'
import { getCurrentUser } from '@/lib/auth'

const emit = defineEmits<{
  (e: 'liked'): void
  (e: 'deleted', id: string): void
}>()
const props = defineProps<{
  post: Post
  /** daftar profil untuk menampilkan nama di kartu & dropdown like */
  profiles?: Array<{ id: string; label: string }>
}>()

/* ---------- map id → label ---------- */
const labelMap = computed<Record<string, string>>(() =>
  Object.fromEntries((props.profiles ?? []).map((p) => [p.id, p.label])),
)
const userLabel = computed(
  () => labelMap.value[props.post.userProfileId] ?? props.post.userProfileId,
)

/* ---------- like by selected profile ---------- */
const selectedUserId = ref<string>('')
const canLike = computed(() => !!selectedUserId.value)
</script>

<template>
  <article class="flex h-full flex-col overflow-hidden rounded-xl border bg-white shadow-sm">
    <!-- Image -->
    <RouterLink :to="{ name: 'detail-post', params: { id: post.id } }" class="block">
      <img :src="post.imageUrl" alt="" class="h-56 w-full object-cover" loading="lazy" />
    </RouterLink>

    <div class="flex grow flex-col gap-3 p-4">
      <!-- INFO -->
      <div class="min-h-[130px]">
        <div class="text-sm text-gray-500">
          User: <span class="font-medium">{{ userLabel }}</span>
        </div>
        <p class="clamp-2 mt-1 text-gray-900">
          {{ post.caption }}
        </p>
        <div class="mt-2 flex items-center gap-2 text-xs text-gray-500">
          <span>{{ new Date(post.createdAt).toLocaleDateString() }}</span>
          <span>•</span>
          <span>{{ post.likes.length }} likes</span>
        </div>
      </div>

      <!-- ACTIONS -->
      <div class="mt-auto flex flex-row justify-between items-center gap-2 pt-2">
        <RouterLink
          :to="{ name: 'detail-post', params: { id: post.id } }"
          class="inline-flex items-center justify-center rounded-full bg-blue-600 px-4 py-1.5 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          Lihat
        </RouterLink>

        <RouterLink
          v-if="getCurrentUser()?.id === props.post.userProfileId"
          :to="{ name: 'edit-post', params: { id: post.id } }"
          class="inline-flex items-center justify-center rounded-full bg-yellow-400 px-4 py-1.5 text-sm font-semibold text-gray-900 transition hover:bg-yellow-500"
        >
          Edit
        </RouterLink>

        <VDeletePostButton
          v-if="getCurrentUser()?.id === props.post.userProfileId"
          :post-id="post.id"
          size="sm"
          class="inline-flex items-center justify-center"
          @deleted="emit('deleted', $event)"
        />
        <VLikeButton
          :post-id="post.id"
          :current-user-id="selectedUserId"
          :likes="props.post.likes"
          v-on:is-liked="emit('liked')">
          ♡
        </VLikeButton>
      </div>
    </div>
  </article>
</template>

<style scoped>
/* clamp 2 baris untuk caption */
.clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
