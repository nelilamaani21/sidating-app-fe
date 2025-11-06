<script setup lang="ts">
import { ref, onMounted, onActivated } from 'vue'
import { useRouter, onBeforeRouteUpdate } from 'vue-router'
import VPostForm from '@/components/post/VPostForm.vue'
import { useUserProfileStore } from '@/stores/profile/profile.store'
import { usePostStore } from '@/stores/post/post.store'
import type { UserProfile } from '@/interfaces/profile.interface'
import type { PostRequest } from '@/interfaces/post.interface'

// store
const userProfileStore = useUserProfileStore()
const postStore = usePostStore()

// router & state
const router = useRouter()
const submitting = ref(false)
const form = ref<PostRequest>({
  userProfileId: '',
  imageUrl: '',
  caption: '',
})

// reactive dropdown profile list
const profiles = ref<Array<{ id: string; label: string }>>([])

// fungsi load profile dari store Pinia
const loadProfiles = async () => {
  await userProfileStore.fetchProfiles()
  profiles.value = userProfileStore.profiles.map((p: UserProfile) => ({
    id: p.id,
    label: p.name || p.nickname || p.email,
  }))
}

// load pertama kali dan setiap route aktif
onMounted(loadProfiles)
onActivated(loadProfiles)
onBeforeRouteUpdate((_to, _from, next) => {
  loadProfiles()
  next()
})

// toast sederhana
const toast = ref<{ show: boolean; type: 'success' | 'error'; msg: string }>({
  show: false,
  type: 'success',
  msg: '',
})
const showToast = (type: 'success' | 'error', msg: string, ms = 3000) => {
  toast.value = { show: true, type, msg }
  setTimeout(() => (toast.value.show = false), ms)
}

// handle submit
const handleSubmit = async (payload: PostRequest) => {
  try {
    // if (!payload.userProfileId) {
    //   showToast('error', 'Pilih user terlebih dahulu')
    //   return
    // }

    submitting.value = true
    await postStore.createPost(payload) // 🔥 GANTI INI
    showToast('success', 'Post berhasil dibuat!')
    await new Promise((r) => setTimeout(r, 1500))
    router.push('/posts')
  } catch (e) {
    console.error(e)
    showToast('error', 'Gagal membuat post!')
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <main class="w-full min-h-screen bg-pink-50 pt-24 py-10 px-4">
    <section class="mx-auto max-w-3xl rounded-xl border bg-white p-6 shadow-sm">
      <h1 class="mb-6 text-xl font-semibold text-pink-600">Create Post</h1>

      <VPostForm
        v-model="form"
        :profiles="profiles"
        :submitting="submitting"
        submit-text="Create"
        @submit="handleSubmit"
      />
    </section>

    <!-- TOAST -->
    <transition name="fade">
      <div
        v-if="toast.show"
        class="fixed right-4 top-24 z-50 rounded-lg px-4 py-2 text-sm shadow-lg text-white"
        :class="toast.type === 'success' ? 'bg-green-600' : 'bg-red-600'"
      >
        {{ toast.msg }}
      </div>
    </transition>
  </main>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
