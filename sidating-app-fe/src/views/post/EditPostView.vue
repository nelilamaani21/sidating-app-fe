<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import VPostForm from '@/components/post/VPostForm.vue'
import { usePostStore } from '@/stores/post/post.store'
import { useUserProfileStore } from '@/stores/profile/profile.store'
import { storeToRefs } from 'pinia'
import type { PostRequest } from '@/interfaces/post.interface'

const postStore = usePostStore()
const profileStore = useUserProfileStore()
const { profiles } = storeToRefs(profileStore)

const route = useRoute()
const router = useRouter()

const submitting = ref(false)
const loading = ref(true)
const form = ref<PostRequest>({
  id: '',
  userProfileId: '',
  imageUrl: '',
  caption: '',
})

// 🧩 Fungsi load data post
const loadPost = async () => {
  loading.value = true
  const id = route.params.id as string

  if (!id) {
    alert('ID post tidak ditemukan di URL.')
    router.push('/posts')
    return
  }

  // pastikan profile sudah ada (buat dropdown)
  await profileStore.fetchProfiles()

  const post = await postStore.getPostById(id)

  if (!post) {
    alert('Post tidak ditemukan.')
    router.push('/posts')
    return
  }

  // isi form dengan data yang diambil
  form.value = {
    id: post.id,
    userProfileId: post.userProfileId,
    imageUrl: post.imageUrl,
    caption: post.caption,
  }

  loading.value = false
}

onMounted(() => {
  loadPost()
})

// 🧩 submit handler
const handleSubmit = async (payload: PostRequest) => {
  try {
    submitting.value = true
    const updated = await postStore.updatePost(payload)

    if (updated) {
      alert('✅ Post berhasil diperbarui!')
      await postStore.fetchPosts()
      router.push('/posts')
    } else {
      alert('⚠️ Gagal memperbarui post.')
    }
  } catch (err) {
    console.error(err)
    alert('Terjadi kesalahan saat update post.')
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <main class="w-full min-h-screen bg-pink-50 pt-24 pb-16 px-4">
    <section class="max-w-5xl mx-auto rounded-xl border bg-white shadow-sm p-6">
      <h1 class="mb-6 text-2xl font-bold text-pink-600">Edit Post</h1>

      <template v-if="loading">
        <p class="text-gray-500 text-center py-8">Memuat data post...</p>
      </template>

      <template v-else>
        <VPostForm
          v-model="form"
          :profiles="profiles.map((p: { id: any; name: any; nickname: any; email: any }) => ({
            id: p.id,
            label: p.name || p.nickname || p.email || p.id,
          }))"
          :submitting="submitting"
          submit-text="Update"
          @submit="handleSubmit"
        />
      </template>
    </section>
  </main>
</template>
