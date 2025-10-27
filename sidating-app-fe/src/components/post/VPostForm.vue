<script setup lang="ts">
import { reactive, watch } from 'vue'
import VInput from '@/components/common/VInput.vue'
import VTextArea from '@/components/common/VTextArea.vue'
import VButton from '@/components/common/VButton.vue'
import type { PostRequest } from '@/interfaces/post.interface'

/**
 * Props:
 * - modelValue: data post (dua arah)
 * - profiles: opsional, untuk dropdown user profile
 * - submitting: indikator loading
 * - submitText: teks tombol
 */
const props = withDefaults(
  defineProps<{
    modelValue: PostRequest
    submitting?: boolean
    submitText?: string
    profiles?: Array<{ id: string; label: string }>
  }>(),
  {
    submitting: false,
    submitText: 'Create',
    profiles: () => [],
  }
)

const emit = defineEmits<{
  (e: 'update:modelValue', v: PostRequest): void
  (e: 'submit', v: PostRequest): void
}>()

// reactive form model
const m = reactive({ ...props.modelValue })

// sinkronkan reactive model ke parent
watch(
  () => m,
  (val) => emit('update:modelValue', val),
  { deep: true }
)

const onSubmit = (e: Event) => {
  e.preventDefault()
  console.log('📤 Form submit data:', JSON.stringify(m, null, 2))
  emit('submit', m)
}
</script>

<template>
  <form class="flex flex-col gap-6 py-4" @submit.prevent="onSubmit">
    <!-- User Selector -->
    <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
      <div class="space-y-1">
        <label for="userProfileId" class="text-sm text-gray-600">User Profile</label>

        <!-- Dropdown jika ada profiles -->
        <template v-if="profiles && profiles.length">
          <select
            id="userProfileId"
            v-model="m.userProfileId"
            class="w-full rounded-md border px-3 py-2"
            required
          >
            <option value="" disabled>Pilih user</option>
            <option
              v-for="u in profiles"
              :key="u.id"
              :value="u.id"
            >
              {{ u.label }}
            </option>
          </select>
        </template>

        <!-- Input manual jika tidak ada profiles -->
        <template v-else>
          <VInput
            v-model="m.userProfileId"
            id="userProfileId"
            name="userProfileId"
            label="User Profile ID"
            placeholder="Masukkan ID user"
          />
        </template>
      </div>

      <!-- Image URL -->
      <VInput
        v-model="m.imageUrl"
        id="imageUrl"
        name="imageUrl"
        label="Image URL"
        placeholder="https://example.com/image.jpg"
        required
      />
    </div>

    <!-- Caption -->
    <VTextArea
      v-model="m.caption"
      id="caption"
      name="caption"
      label="Caption"
      placeholder="Tulis caption di sini..."
    />

    <!-- Tombol aksi -->
    <div class="flex justify-end gap-2 pt-4">
      <VButton
        type="button"
        class="bg-slate-600 hover:bg-slate-800 text-white"
        @click="$router.back()"
      >
        Back
      </VButton>

      <VButton
        type="submit"
        class="bg-pink-600 hover:bg-pink-800 text-white"
        :disabled="submitting"
      >
        {{ submitText }}
      </VButton>
    </div>
  </form>
</template>

<style scoped>
form {
  width: 100%;
  max-width: 700px;
  margin: 0 auto;
}
</style>
