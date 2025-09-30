<script setup lang="ts">
import { RouterLink, useRoute } from 'vue-router'

const route = useRoute()

// aktif kalau path persis atau child path (mis. /profiles atau /profiles/123)
const isActive = (base: string, exact = false) => {
  if (exact) return route.path === base
  return route.path === base || route.path.startsWith(base + '/')
}

const linkClass = (base: string, exact = false) =>
  isActive(base, exact) ? 'text-pink-600' : 'text-black hover:text-pink-600'
</script>

<template>
  <header
    class="fixed top-0 left-0 z-50 flex w-full items-center justify-between gap-4 bg-white px-3 py-4 border-b"
  >
    <RouterLink to="/" class="text-xl font-bold text-pink-600">SiDating</RouterLink>

    <nav class="flex items-center gap-4">
      <!-- Home aktif hanya di "/" -->
      <RouterLink to="/" :class="linkClass('/', true)">Home</RouterLink>

      <!-- Profiles aktif di /profiles dan turunannya -->
      <RouterLink to="/profiles" :class="linkClass('/profiles')">Profiles</RouterLink>

      <!-- Posts aktif di /posts dan turunannya -->
      <RouterLink to="/posts" :class="linkClass('/posts')">Posts</RouterLink>
    </nav>
  </header>
</template>
