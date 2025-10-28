<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'

const props = defineProps<{
  items: { label: string; value: string }[]
  modelValue?: string
  placeholder?: string
}>()

// Event dibuat “netral” biar kompatibel dengan handler union type di parent
const emit = defineEmits(['update:modelValue'])

const open = ref(false)
const root = ref<HTMLElement | null>(null)

const currentLabel = () =>
  props.items.find(i => i.value === props.modelValue)?.label ??
  props.placeholder ?? 'Select'

const onDocClick = (e: MouseEvent) => {
  if (!root.value) return
  if (!root.value.contains(e.target as Node)) open.value = false
}

onMounted(() => document.addEventListener('click', onDocClick))
onBeforeUnmount(() => document.removeEventListener('click', onDocClick))

const choose = (v: string) => {
  emit('update:modelValue', v)
  open.value = false
}
</script>

<template>
  <div ref="root" class="relative inline-block text-left">
    <button
      type="button"
      class="inline-flex w-44 justify-between rounded-md border bg-white px-3 py-2 text-sm"
      @click="open = !open"
    >
      <span class="truncate">{{ currentLabel() }}</span>
      <svg class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
        <path
          fill-rule="evenodd"
          d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 10.94l3.71-3.71a.75.75 0 1 1 1.06 1.06l-4.24 4.24a.75.75 0 0 1-1.06 0L5.21 8.29a.75.75 0 0 1 .02-1.08z"
          clip-rule="evenodd"
        />
      </svg>
    </button>

    <div v-if="open" class="absolute z-50 mt-1 w-44 rounded-md border bg-white shadow">
      <ul class="py-1 text-sm">
        <li v-for="it in props.items" :key="it.value">
          <button
            type="button"
            class="w-full px-3 py-2 text-left hover:bg-gray-100"
            @click="choose(it.value)"
          >
            {{ it.label }}
          </button>
        </li>
      </ul>
    </div>
  </div>
</template>
