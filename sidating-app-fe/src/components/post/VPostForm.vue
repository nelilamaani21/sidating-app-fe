<script setup lang="ts">
import VInput from '@/components/common/VInput.vue'
import VTextArea from '@/components/common/VTextArea.vue'
import VButton from '@/components/common/VButton.vue'
import { computed } from 'vue'
import type { PostRequest } from '@/interfaces/post.interface'

const props = withDefaults(defineProps<{
  modelValue: PostRequest
  submitting?: boolean
  submitText?: string
  /** jika diisi, field userId akan menjadi dropdown */
  profiles?: Array<{ id: string; label: string }>
}>(), {
  submitting: false,
  submitText: 'Create',
  profiles: () => [],
})

const emit = defineEmits<{
  (e: 'update:modelValue', v: PostRequest): void
  (e: 'submit', v: PostRequest): void
}>()

const m = computed<PostRequest>({
  get: () => props.modelValue,
  set: (v) => emit('update:modelValue', v),
})

const onSubmit = (e: Event) => {
  e.preventDefault()
  emit('submit', m.value)
}
</script>

<template>
  <form class="flex flex-col gap-6 py-4" @submit="onSubmit">
    <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
      <!-- Jika ada profiles, pakai SELECT; kalau tidak, fallback input bebas -->
      <div class="space-y-1">
        <label for="userId" class="text-sm text-gray-600">User ID</label>
        <template v-if="profiles && profiles.length">
          <select
            id="userId"
            v-model="m.userId"
            class="w-full rounded-md border px-3 py-2"
          >
            <option value="" disabled>Pilih user</option>
            <option v-for="u in profiles" :key="u.id" :value="u.id">{{ u.label }}</option>
          </select>
        </template>
        <template v-else>
          <VInput v-model="m.userId" id="userId" name="userId" />
        </template>
      </div>

      <VInput v-model="m.imageUrl" id="imageUrl" name="imageUrl" label="Image URL" />
    </div>

    <VTextArea v-model="m.caption" id="caption" name="caption" label="Caption" />

    <div class="flex justify-end gap-2 pt-4">
      <VButton type="button" class="bg-slate-600 hover:bg-slate-800 text-white" @click="$router.back()">
        Back
      </VButton>
      <VButton type="submit" class="bg-pink-600 hover:bg-pink-800 text-white" :disabled="submitting">
        {{ submitText }}
      </VButton>
    </div>
  </form>
</template>
