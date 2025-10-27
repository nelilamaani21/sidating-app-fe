<script setup lang="ts">
import { computed } from 'vue'
import VDropdown from '@/components/common/VDropdown.vue'
import type { Post } from '@/interfaces/post.interface'

const props = defineProps<{
  posts: Post[]
  modelValue: { user: string; sort: 'asc' | 'desc' | 'all' }
}>()

const emit = defineEmits(['update:modelValue'])

const users = computed(() => {
  const uniqueIds = [...new Set(props.posts.map(p => p.userProfileId))]
  const items = uniqueIds.map(id => {
    const post = props.posts.find(p => p.userProfileId === id)
    const label = post?.userProfileName || id
    return { label, value: id }
  })
  return [{ label: 'Semua User', value: 'all' }, ...items]
})

const sortItems = [
  { label: 'Terbaru', value: 'desc' },
  { label: 'Terlama', value: 'asc' },
  { label: 'Tanpa Sort', value: 'all' },
]

const updateUser = (v: string) =>
  emit('update:modelValue', { ...props.modelValue, user: v })

const updateSort = (v: string) =>
  emit('update:modelValue', { ...props.modelValue, sort: v as 'asc' | 'desc' | 'all' })
</script>

<template>
  <div class="flex items-center gap-3">
    <VDropdown
      :items="users"
      :model-value="modelValue.user"
      placeholder="Pilih User"
      @update:modelValue="updateUser"
    />
    <VDropdown
      :items="sortItems"
      :model-value="modelValue.sort"
      placeholder="Sort"
      @update:modelValue="updateSort"
    />
  </div>
</template>

<template>
  <div class="flex items-center gap-3">
    <VDropdown
      :items="users"
      :model-value="modelValue.user"
      placeholder="Pilih User"
      @update:modelValue="updateUser"
    />
    <VDropdown
      :items="sortItems"
      :model-value="modelValue.sort"
      placeholder="Sort"
      @update:modelValue="updateSort"
    />
  </div>
</template>
