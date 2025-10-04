<script setup lang="ts">
import { ref } from 'vue'
import { postService } from '@/services/post.service'

const props = withDefaults(defineProps<{
  postId: string
  size?: 'sm' | 'md'
  /** durasi toast (ms) */
  duration?: number
  /** posisi toast: 'top' | 'bottom' */
  toastPos?: 'top' | 'bottom'
}>(), {
  size: 'sm',
  duration: 3000,        // <<< lebih lama
  toastPos: 'top',       // <<< pindah ke atas (bisa 'bottom' juga)
})

const emit = defineEmits<{ (e: 'deleted', id: string): void }>()

const deleting = ref(false)
const toast = ref<{show:boolean; ok:boolean; msg:string}>({ show:false, ok:true, msg:'' })

const showToast = (ok:boolean, msg:string) => {
  toast.value = { show:true, ok, msg }
  setTimeout(() => (toast.value.show = false), props.duration)
}

const onDelete = async () => {
  if (deleting.value) return
  if (!confirm('Yakin hapus post ini?')) return

  deleting.value = true
  const ok = postService.deletePost(props.postId)
  if (ok) {
    showToast(true, 'Post dihapus!')
    // beri jeda singkat biar user lihat tombol berubah lalu hapus dari list
    setTimeout(() => emit('deleted', props.postId), 250)
  } else {
    showToast(false, 'Gagal menghapus post')
  }
  deleting.value = false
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
    Hapus
  </button>

  <!-- Toast -->
  <transition name="fade">
    <div
      v-if="toast.show"
      :class="[
        'fixed z-50 rounded-lg px-3 py-1.5 text-sm text-white shadow-lg',
        toast.ok ? 'bg-green-600' : 'bg-red-600',
        // posisi: top/bottom right
        toastPos === 'top' ? 'right-4 top-24' : 'right-4 bottom-6'
      ]"
      aria-live="polite"
      role="status"
    >
      {{ toast.msg }}
    </div>
  </transition>
</template>

<style scoped>
.fade-enter-active,.fade-leave-active{transition:opacity .2s}
.fade-enter-from,.fade-leave-to{opacity:0}
</style>
