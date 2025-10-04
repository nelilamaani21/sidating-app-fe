<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import VPostForm from '@/components/post/VPostForm.vue'
import { postService } from '@/services/post.service'

type PostForm = { userId: string; imageUrl: string; caption: string }

const route = useRoute()
const router = useRouter()
const submitting = ref(false)
const form = ref<PostForm>({ userId: '', imageUrl: '', caption: '' })

// toast seragam
const toast = ref<{show:boolean; type:'success'|'error'; msg:string}>({
  show:false, type:'success', msg:''
})
const showToast = (type:'success'|'error', msg:string, ms=1600) => {
  toast.value = { show:true, type, msg }
  setTimeout(() => (toast.value.show = false), ms)
}

onMounted(() => {
  const id = route.params.id as string
  const post = postService.getPost(id)
  if (!post) {
    showToast('error', 'Post tidak ditemukan')
    setTimeout(() => router.push('/posts'), 800)
    return
  }
  form.value = { userId: post.userId, imageUrl: post.imageUrl, caption: post.caption }
})

const handleSubmit = async (payload: PostForm) => {
  try {
    submitting.value = true
    const id = route.params.id as string
    const updated = postService.updatePost(id, payload)
    if (!updated) throw new Error('not found')

    showToast('success', 'Post berhasil diupdate!')
    await new Promise(r => setTimeout(r, 1000))
    router.push('/posts')
  } catch (e) {
    console.error(e)
    showToast('error', 'Gagal mengupdate post!')
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <main class="w-full min-h-screen bg-pink-50 pt-24 pb-16 px-4">
    <section class="max-w-5xl mx-auto">
      <h1 class="mb-6 text-2xl font-bold text-pink-600">Edit Post</h1>
      <VPostForm v-model="form" :submitting="submitting" submit-text="Save Changes" @submit="handleSubmit"/>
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
