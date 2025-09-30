<script setup lang="ts">
import { RouterView } from 'vue-router'
import { Toaster } from 'vue-sonner'
import VNavbar from './components/layout/VNavbar.vue'
import 'simple-datatables/dist/style.css'

</script>

<template>
  <Toaster position="top-center" richColors />
  <VNavbar />
  <RouterView />
</template>
