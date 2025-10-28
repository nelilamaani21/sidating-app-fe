<script setup lang="ts">
withDefaults(
  defineProps<{
    id: string
    label?: string | null
    type?: string
    name?: string
    modelValue?: string // <-- ubah ke optional
  }>(),
  {
    type: 'text',
    modelValue: '', // fallback default
  }
)

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
}>()

const handleInput = (e: Event) => {
  const target = e.target as HTMLInputElement
  emit('update:modelValue', target.value)
}
</script>

<template>
  <div class="flex flex-col gap-1 w-full">
    <label v-if="label" :for="id" class="text-sm text-gray-600 font-medium">
      {{ label }}
    </label>
    <input
      :id="id"
      :type="type"
      :name="name"
      :value="modelValue ?? ''"
      class="rounded-lg border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-pink-500 focus:outline-none"
      @input="handleInput"
    />
  </div>
</template>
