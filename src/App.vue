<template>
  <div class="d-flex vh-100 bg-dark text-light">
    <!-- Sidebar -->
    <Sidebar />

    <!-- Main content area -->
    <div class="flex-grow-1 d-flex flex-column overflow-auto">
      
    <!-- 🧭 Route Header -->
    <div
      class="px-4 py-3"
      style="background: transparent;"
    >
      <h5 class="fw-bold mb-0" style="color: var(--bs-info, #0d6efd);">
        {{ routeTitle }}
      </h5>
    </div>



      <!-- Main page content -->
      <div class="p-4 flex-grow-1 overflow-auto">
        <router-view />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import Sidebar from "./components/Sidebar.vue";
import { useRoute } from "vue-router";
import { computed } from "vue";

const route = useRoute();

// Compute a human-friendly title for the current route
const routeTitle = computed(() => {
  // Try route name or meta.title if provided
  if (route.name) return route.name.toString();
  if (route.meta?.title) return route.meta.title.toString();

  // Fallback: make a title from the path (e.g. /inbox-events -> Inbox Events)
  const path = route.path.replace("/", "").replace(/-/g, " ");
  return path ? path.charAt(0).toUpperCase() + path.slice(1) : "Dashboard";
});
</script>

<style>
.sidebar {
  min-width: 220px;
  max-width: 220px;
}
</style>
