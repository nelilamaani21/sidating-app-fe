<script setup lang="ts">
import VButton from '../common/VButton.vue'
import { useUserProfileStore } from '@/stores/profile/profile.store'
import { toast } from 'vue-sonner'

const emit = defineEmits(['deleted'])

const { profileId } = defineProps({
  profileId: {
    type: String,
    required: true,
  },
})

const profileStore = useUserProfileStore()

const deleteProfile = async () => {
  if (!confirm('Yakin ingin menghapus profil ini?')) return
  await profileStore.deleteProfile(profileId)
  emit('deleted', profileId)
}
</script>

<template>
  <VButton
    @click="deleteProfile"
    class="bg-rose-600 hover:bg-rose-800 text-white font-semibold rounded-full px-4 py-1.5"
  >
    Hapus
  </VButton>
</template>
