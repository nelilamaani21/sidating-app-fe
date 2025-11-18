<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import { storeToRefs } from 'pinia'
import { usePostStore } from '@/stores/post/post.store'
import { useUserProfileStore } from '@/stores/profile/profile.store'
import VLikeButton from '@/components/post/VLikeButton.vue'
import VDeletePostButton from '@/components/post/VDeletePostButton.vue'
import ReplySection from '@/components/reply/ReplySection.vue'

// setup store & router
const route = useRoute()
const router = useRouter()
const postStore = usePostStore()
const profileStore = useUserProfileStore()

const { posts } = storeToRefs(postStore)
const { profiles } = storeToRefs(profileStore)

const postId = route.params.id as string
const selectedUserId = ref('')

// load data awal
onMounted(async () => {
  if (posts.value.length === 0) await postStore.fetchPosts()
  if (profiles.value.length === 0) await profileStore.fetchProfiles()

  const found = posts.value.find(p => p.id === postId)
  if (!found) {
    alert('Post tidak ditemukan')
    router.push('/posts')
  }
})

// reactive post langsung dari store
const post = computed(() => posts.value.find(p => p.id === postId))

// daftar dropdown user
const profileOptions = computed(() =>
  profiles.value.map(p => ({
    id: p.id,
    label: p.name || p.nickname || p.email || p.id,
  }))
)

const canLike = computed(() => !!selectedUserId.value)

// mapping ID → label
const profileLabelMap = computed<Record<string, string>>(() =>
  Object.fromEntries(profileOptions.value.map(p => [p.id, p.label]))
)

// daftar user yang nge-like
const likedUsers = computed(() => {
  if (!post.value?.likes?.length) return []
  return post.value.likes
    .map(id => profileLabelMap.value[id] || id)
    .filter(Boolean)
})
</script>

<template>
  <main class="w-full min-h-screen bg-pink-50 pt-24 pb-12 px-4">
    <section class="mx-auto w-full max-w-5xl rounded-xl bg-white shadow-sm overflow-hidden">
      <!-- HEADER -->
      <div class="flex items-center justify-between px-6 pt-5">
        <h1 class="text-lg font-semibold text-pink-600">Detail Post</h1>
        <span
          class="rounded-full bg-pink-100 px-3 py-1 text-xs font-medium text-pink-700"
        >
          Likes: {{ post?.likes?.length ?? 0 }}
        </span>
      </div>

      <!-- IMAGE -->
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

      <!-- META -->
      <div class="flex flex-wrap items-center gap-2 px-6 py-3">
        <span class="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
          User: {{ post?.userProfileName || post?.userProfileId || '-' }}
        </span>
        <span class="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
          {{
            post?.createdAt
              ? new Date(post.createdAt).toLocaleDateString()
              : '-'
          }}
        </span>
      </div>

      <!-- CAPTION -->
      <div class="px-6 pb-4 space-y-2">
        <div class="text-sm text-gray-500">Caption</div>
        <p class="text-gray-900">{{ post?.caption }}</p>

        <!-- ❤️ daftar user yang nge-like -->
        <div v-if="likedUsers.length" class="pt-2 text-sm text-gray-700">
          ❤️ Disukai oleh:
          <span class="font-medium">
            {{ likedUsers.join(', ') }}
          </span>
        </div>
        <div v-else class="pt-2 text-sm text-gray-400">
          Belum ada yang menyukai postingan ini.
        </div>
      </div>

      <div class="h-px w-full bg-slate-100"></div>

      <!-- ACTIONS -->
      <div class="flex items-center gap-2 px-6 py-4 flex-wrap md:flex-nowrap justify-end">
        <button
          type="button"
          class="h-10 rounded-full bg-blue-600 px-4 text-white hover:bg-blue-700 transition"
          @click="router.back()"
        >
          Back
        </button>

        <RouterLink :to="{ name: 'edit-post', params: { id: postId } }">
          <button
            type="button"
            class="h-10 rounded-full bg-yellow-400 px-4 text-gray-900 hover:bg-yellow-500 transition"
          >
            Edit
          </button>
        </RouterLink>

        <!-- Reply Section -->
    <div class="mt-8 pt-8 border-t border-gray-200">
      <ReplySection :postId="postId" />
    </div>


        <!-- Dropdown + Like -->
        <div class="flex items-center gap-2">
          <select
            v-model="selectedUserId"
            class="h-10 rounded-full border px-3 text-sm text-slate-700"
          >
            <option value="">Pilih user</option>
            <option v-for="u in profileOptions" :key="u.id" :value="u.id">
              {{ u.label }}
            </option>
          </select>

          <VLikeButton
            v-if="canLike && post"
            :post-id="post.id"
            :current-user-id="selectedUserId"
          />
          <button
            v-else
            disabled
            class="h-10 w-[56px] rounded-md border px-3 text-sm text-slate-400"
            title="Pilih profile dulu untuk Like"
          >
            ♡
          </button>
        </div>

        <VDeletePostButton
          v-if="post"
          :post-id="post.id"
          class="h-10 rounded-full bg-red-600 px-4 text-white hover:bg-red-700 transition"
          @deleted="() => router.push('/posts')"
        >
          Hapus
        </VDeletePostButton>
      </div>
    </section>
  </main>
</template>
