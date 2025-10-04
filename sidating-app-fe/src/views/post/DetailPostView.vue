<script setup lang="ts">
import { ref, computed, watchEffect, onMounted } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import { postService } from '@/services/post.service'
import { profileService } from '@/services/profile.service'

import VLikeButton from '@/components/post/VLikeButton.vue'
import VDeletePostButton from '@/components/post/VDeletePostButton.vue'
import type { Post } from '@/interfaces/post.interface'

const route = useRoute()
const router = useRouter()
const postId = route.params.id as string

const post = ref<Post | undefined>(undefined)
const likeCount = ref(0)

// profiles buat dropdown user (like berbasiskan user)
const profiles = ref(
  profileService.getAllProfiles().map(p => ({
    id: p.id,
    label: p.name || p.nickname || p.email || p.id,
  }))
)
const selectedUserId = ref('') // kosong = belum pilih

const canLike = computed(() => !!selectedUserId.value)

watchEffect(() => {
  const p = postService.getPost(postId)
  post.value = p
  likeCount.value = p?.likes.length ?? 0
})

onMounted(() => {
  const p = postService.getPost(postId)
  if (!p) {
    alert('Post tidak ditemukan')
    router.replace('/posts')
  }
})
</script>

<template>
  <main class="w-full min-h-screen bg-pink-50 pt-24 pb-12 px-4">
    <section class="mx-auto w-full max-w-5xl rounded-xl bg-white shadow-sm overflow-hidden">

      <!-- Header -->
      <div class="flex items-center justify-between px-6 pt-5">
        <h1 class="text-lg font-semibold text-pink-600">Detail Post</h1>
        <span class="rounded-full bg-pink-100 px-3 py-1 text-xs font-medium text-pink-700">
          Likes: {{ likeCount }}
        </span>
      </div>

      <!-- Gambar -->
      <div class="mt-3">
        <img
          v-if="post?.imageUrl"
          :src="post.imageUrl"
          alt="post-image"
          class="aspect-video w-full object-cover"
          loading="lazy"
        />
        <div v-else class="grid aspect-video w-full place-items-center text-gray-500">
          Tidak ada gambar
        </div>
      </div>

      <!-- Chips info -->
      <div class="flex flex-wrap items-center gap-2 px-6 py-3">
        <span class="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
          User: {{ post?.userId || '-' }}
        </span>
        <span class="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
          {{
            post
              ? new Date(post.createdAt).toLocaleDateString(
                  undefined,
                  { weekday:'long', day:'2-digit', month:'long', year:'numeric' }
                )
              : '-'
          }}
        </span>
      </div>

      <!-- Caption -->
      <div class="px-6 pb-4">
        <div class="mb-1 text-sm text-gray-500">Caption</div>
        <p class="text-gray-900">
          {{ post?.caption }}
        </p>
      </div>

      <div class="h-px w-full bg-slate-100"></div>

      <!-- Action bar (sejajar & seragam) -->
      <div class="flex items-center gap-2 px-6 py-4 flex-wrap md:flex-nowrap justify-end">
        <!-- Back (biru) -->
        <button
          type="button"
          class="h-10 rounded-full bg-blue-600 px-4 text-white hover:bg-blue-700 transition"
          @click="router.back()"
        >
          Back
        </button>

        <!-- Edit (kuning) -->
        <RouterLink :to="{ name: 'edit-post', params: { id: postId } }">
          <button
            type="button"
            class="h-10 rounded-full bg-yellow-400 px-4 text-gray-900 hover:bg-yellow-500 transition"
          >
            Edit
          </button>
        </RouterLink>

        <!-- Select user + Like (tombol seragam) -->
        <div class="flex items-center gap-2">
          <select
            v-model="selectedUserId"
            class="h-10 rounded-full border px-3 text-sm text-slate-700"
            title="Pilih profile untuk Like"
          >
            <option value="">Select a profile</option>
            <option v-for="u in profiles" :key="u.id" :value="u.id">{{ u.label }}</option>
          </select>

          <VLikeButton
            :post-id="postId"
            :current-user-id="selectedUserId || '—'"
            :disabled="!canLike"
            class="h-10 rounded-full px-4"
          />
        </div>

        <!-- Hapus (merah) -->
        <VDeletePostButton
          :post-id="postId"
          class="h-10 rounded-full bg-red-600 px-4 text-white hover:bg-red-700 transition"
          @deleted="() => router.push('/posts')"
        >
          Hapus
        </VDeletePostButton>
      </div>
    </section>
  </main>
</template>
