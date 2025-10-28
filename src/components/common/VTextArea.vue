<script setup lang="ts">
withDefaults(
  defineProps<{
    id: string
    label?: string | null
    name?: string
    modelValue?: string // <-- ubah ke optional
  }>(),
  {
    modelValue: '',
  }
)

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
}>()

const handleInput = (e: Event) => {
  const target = e.target as HTMLTextAreaElement
  emit('update:modelValue', target.value)
}
</script>

<template>
  <div class="flex flex-col gap-1 w-full">
    <label v-if="label" :for="id" class="text-sm text-gray-600 font-medium">
      {{ label }}
    </label>
    <textarea
      :id="id"
      :name="name"
      :value="modelValue ?? ''"
      rows="4"
      class="rounded-lg border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-pink-500 focus:outline-none resize-y"
      @input="handleInput"
    />
  </div>
</template>
