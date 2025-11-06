<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import VPostCard from '@/components/post/VPostCard.vue'
import { usePostStore } from '@/stores/post/post.store'
import { useUserProfileStore } from '@/stores/profile/profile.store'
import { storeToRefs } from 'pinia'
import { isAdmin } from '@/lib/rbac'
import { toast } from 'vue-sonner'

const postStore = usePostStore()
const profileStore = useUserProfileStore()

// reactive reference dari store
const { posts, loading } = storeToRefs(postStore)
const { profiles } = storeToRefs(profileStore)

// load data post & profile dari backend
onMounted(async () => {
  await postStore.fetchPosts()
  await profileStore.fetchProfiles()
  await Promise.all([postStore.fetchPosts(), profileStore.fetchProfiles()])

  for (var i in postStore.posts) {
    
  }
})

// map profile untuk dropdown
const profileOptions = computed(() =>
  profiles.value.map(p => ({
    id: p.id,
    label: p.name || p.nickname || p.email || p.id,
  }))
)

// filter UI
const filterDraft = ref({ user: '', sort: 'desc' })
const filterApplied = ref({ user: '', sort: 'desc' })

const applyFilter = () => (filterApplied.value = { ...filterDraft.value })
const resetFilter = () => {
  filterDraft.value = { user: '', sort: 'desc' }
  filterApplied.value = { user: '', sort: 'desc' }
}

// hasil filter yang ditampilkan
const shownPosts = computed(() => {
  let arr = [...posts.value]
  if (filterApplied.value.user) {
    arr = arr.filter(p => p.userProfileId === filterApplied.value.user)
  }
  arr.sort((a, b) =>
    filterApplied.value.sort === 'asc'
      ? new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
      : new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  )
  return arr
})
</script>

<template>
  <main class="w-full min-h-screen bg-pink-50 pt-24 pb-16 px-4">
    <section class="mx-auto max-w-7xl space-y-6">
      <div class="flex items-center justify-between">
        <h1 class="text-2xl font-bold">Post</h1>
        <RouterLink
          to="/posts/create"
          class="rounded-md bg-pink-600 px-4 py-2 text-white hover:bg-pink-700"
        >
          + Buat Post Baru
        </RouterLink>
      </div>

      <!-- Filter -->
      <div class="rounded-xl bg-white p-4 shadow-sm space-y-3">
        <div class="grid gap-3 md:grid-cols-2">
          <!-- Dropdown User -->
          <div v-if="isAdmin()" class="space-y-2">
            <label class="text-sm text-gray-600">Filter by user</label>
            <select v-model="filterDraft.user" class="w-full rounded-md border px-3 py-2">
              <option value="">Semua user</option>
              <option v-for="u in profileOptions" :key="u.id" :value="u.id">
                {{ u.label }}
              </option>
            </select>
          </div>

          <!-- Sort -->
          <div class="space-y-2">
            <label class="text-sm text-gray-600">Sort by</label>
            <select v-model="filterDraft.sort" class="w-full rounded-md border px-3 py-2">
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

      <!-- Loading -->
      <template v-if="postStore.loading">
        <p class="text-center text-gray-500 py-10">Loading posts...</p>
      </template>

      <!-- Grid -->
      <template v-else-if="shownPosts.length">
        <div
          class="grid gap-6 md:gap-7
                 [grid-template-columns:repeat(auto-fill,minmax(280px,1fr))]"
        >
          <VPostCard
            v-for="p in shownPosts"
            :key="p.id"
            :post="p"
            :profiles="profileOptions"
            @deleted="postStore.fetchPosts()"
            @liked="postStore.fetchPosts()"
          />
        </div>
      </template>

      <!-- Empty -->
      <template v-else>
        <div
          class="flex flex-col items-center justify-center rounded-xl border bg-white py-16 px-6 text-center"
        >
          <p class="mb-3 text-gray-600">Belum ada post yang cocok.</p>
          <RouterLink
            to="/posts/create"
            class="rounded-md bg-pink-600 px-4 py-2 text-white hover:bg-pink-700"
          >
            Buat Posaru
          </RouterLink>
        </div>
      </template>
    </section>
  </main>
</template>
