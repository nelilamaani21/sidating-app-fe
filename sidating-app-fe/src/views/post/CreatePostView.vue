<script setup lang="ts">
import { ref, onMounted, onActivated } from 'vue'
import { useRouter, onBeforeRouteUpdate } from 'vue-router'
import VPostForm from '@/components/post/VPostForm.vue'
import { postService } from '@/services/post.service'
import { profileService } from '@/services/profile.service'
import type { PostRequest } from '@/interfaces/post.interface'

const router = useRouter()
const submitting = ref(false)

// model form
const form = ref<PostRequest>({ userId: '', imageUrl: '', caption: '' })

// daftar user untuk dropdown (REACTIVE + auto-refresh)
const profiles = ref<Array<{ id: string; label: string }>>([])

const loadProfiles = () => {
  profiles.value = profileService.getAllProfiles().map(p => ({
    id: p.id,
    label: p.name || p.nickname || p.email || p.id,
  }))
}

// muat saat halaman tampil pertama kali
onMounted(loadProfiles)
// muat lagi kalau balik ke halaman ini (keep-alive)
onActivated(loadProfiles)
// muat lagi kalau route berubah ke path yang sama
onBeforeRouteUpdate((_to, _from, next) => {
  loadProfiles()
  next()
})

// --- mini toast ---
const toast = ref<{show:boolean; type:'success'|'error'; msg:string}>({
  show:false, type:'success', msg:''
})
const showToast = (type:'success'|'error', msg:string, ms=3000) => {
  toast.value = { show:true, type, msg }
  setTimeout(() => (toast.value.show = false), ms)
}

const handleSubmit = async (payload: PostRequest) => {
  try {
    if (!payload.userId) {
      showToast('error', 'Pilih user terlebih dahulu')
      return
    }
    submitting.value = true
    postService.createPost(payload)
    showToast('success', 'Post berhasil dibuat!')
    await new Promise(r => setTimeout(r, 3000)) // beri waktu toast tampil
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
.fade-enter-active,.fade-leave-active{transition:opacity .2s}
.fade-enter-from,.fade-leave-to{opacity:0}
</style>
