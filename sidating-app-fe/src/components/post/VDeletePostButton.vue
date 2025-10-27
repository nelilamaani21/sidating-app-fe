<script setup lang="ts">
import { ref } from 'vue'
import { usePostStore } from '@/stores/post/post.store' // ✅ ganti ini
import { toast } from 'vue-sonner'

const props = withDefaults(
  defineProps<{
    postId: string
    size?: 'sm' | 'md'
    duration?: number
    toastPos?: 'top' | 'bottom'
  }>(),
  {
    size: 'sm',
    duration: 3000,
    toastPos: 'top',
  }
)

const emit = defineEmits<{ (e: 'deleted', id: string): void }>()

const deleting = ref(false)
const postStore = usePostStore() // ✅ ambil Pinia store

const onDelete = async () => {
  if (deleting.value) return
  if (!confirm('Yakin ingin menghapus post ini?')) return

  deleting.value = true
  try {
    await postStore.deletePost(props.postId) // ✅ panggil store yg ke backend
    toast.success('Post berhasil dihapus!')

    // delay dikit biar smooth sebelum emit
    setTimeout(() => emit('deleted', props.postId), 300)
  } catch (err) {
    console.error(err)
    toast.error('Gagal menghapus post!')
  } finally {
    deleting.value = false
  }
}
</script>

<template>
  <button
    type="button"
    :disabled="deleting"
    :class="[
      'inline-flex items-center justify-center font-semibold rounded-full transition',
      'bg-red-600 hover:bg-red-700 text-white disabled:opacity-60 disabled:cursor-not-allowed',
      size === 'sm' ? 'text-sm px-4 py-1.5' : 'w-full text-base px-5 py-3'
    ]"
    @click="onDelete"
  >
    {{ deleting ? 'Menghapus...' : 'Hapus' }}
  </button>
</template>
