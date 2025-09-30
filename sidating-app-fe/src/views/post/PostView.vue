<script setup lang="ts">
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import VPostCard from '@/components/post/VPostCard.vue'
import { postService } from '@/services/post.service'
import { profileService } from '@/services/profile.service'
import type { Post } from '@/interfaces/post.interface'

const allPosts = ref<Post[]>(postService.getAllPosts())

// daftar profiles untuk dropdown (nama/tampilan)
const profiles = ref(profileService.getAllProfiles().map(p => ({
  id: p.id,
  label: p.name || p.nickname || p.email || p.id,
})))

// FILTER DRAFT (UI) & APPLIED (yang dipakai komputasi)
const filterDraft = ref<{ user: string; sort: 'asc' | 'desc' }>({
  user: '',      // '' = semua user
  sort: 'desc',  // 'Newest'
})
const filterApplied = ref<{ user: string; sort: 'asc' | 'desc' }>({
  user: '',
  sort: 'desc',
})

const applyFilter = () => {
  filterApplied.value = { ...filterDraft.value }
}
const resetFilter = () => {
  filterDraft.value = { user: '', sort: 'desc' }
  filterApplied.value = { user: '', sort: 'desc' }
}

// hasil yang ditampilkan
const shownPosts = computed(() => {
  let arr = [...allPosts.value]
  if (filterApplied.value.user) {
    arr = arr.filter(p => p.userId === filterApplied.value.user)
  }
  arr.sort((a, b) =>
    filterApplied.value.sort === 'asc'
      ? a.createdAt.getTime() - b.createdAt.getTime()
      : b.createdAt.getTime() - a.createdAt.getTime()
  )
  return arr
})

// sinkron list saat ada card menghapus data
const handleDeleted = (id: string) => {
  allPosts.value = allPosts.value.filter(p => p.id !== id)
}
</script>

<template>
  <main class="w-full min-h-screen bg-pink-50 pt-24 pb-16 px-4">
    <section class="mx-auto max-w-7xl space-y-6">
      <!-- Bar atas -->
      <div class="flex items-center justify-between">
        <h1 class="text-2xl font-bold">Post</h1>
        <RouterLink
          to="/posts/create"
          class="rounded-md bg-pink-600 px-4 py-2 text-white hover:bg-pink-700"
        >
          + Buat Post Baru
        </RouterLink>
      </div>

      <!-- Filter area -->
      <div class="rounded-xl bg-white p-4 shadow-sm space-y-3">
        <div class="grid gap-3 md:grid-cols-2">
          <div class="space-y-2">
            <label class="text-sm text-gray-600">Filter by user</label>
            <select
              v-model="filterDraft.user"
              class="w-full rounded-md border px-3 py-2"
            >
              <option value="">Semua user</option>
              <option v-for="u in profiles" :key="u.id" :value="u.id">
                {{ u.label }}
              </option>
            </select>
          </div>

          <div class="space-y-2">
            <label class="text-sm text-gray-600">Sort by</label>
            <select
              v-model="filterDraft.sort"
              class="w-full rounded-md border px-3 py-2"
            >
              <option value="desc">Newest</option>
              <option value="asc">Oldest</option>
            </select>
          </div>
        </div>

        <div class="flex items-center gap-3">
          <button
            class="rounded-md bg-emerald-600 px-4 py-2 text-white hover:bg-emerald-700"
            @click="applyFilter"
          >
            Apply
          </button>
          <button
            class="rounded-md bg-gray-200 px-4 py-2 hover:bg-gray-300"
            @click="resetFilter"
          >
            Reset
          </button>
        </div>
      </div>

      <!-- Grid card -->
      <template v-if="shownPosts.length">
        <div
          class="grid gap-6 md:gap-7
                 [grid-template-columns:repeat(auto-fill,minmax(280px,1fr))]"
        >
          <VPostCard
            v-for="p in shownPosts"
            :key="p.id"
            :post="p"
            :profiles="profiles"
            @deleted="handleDeleted"
          />
        </div>
      </template>

      <!-- Empty state -->
      <template v-else>
        <div class="flex flex-col items-center justify-center rounded-xl border bg-white py-16 px-6 text-center">
          <p class="mb-3 text-gray-600">Belum ada post yang cocok.</p>
          <RouterLink
            to="/posts/create"
            class="rounded-md bg-pink-600 px-4 py-2 text-white hover:bg-pink-700"
          >
            Buat Post Baru
          </RouterLink>
        </div>
      </template>
    </section>
  </main>
</template>
