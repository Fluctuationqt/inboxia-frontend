<!-- src/components/Sidebar.vue -->
<template>
  <div 
    class="d-flex flex-column flex-shrink-0 p-3 text-white"
    style="width: 220px; height: 100vh; background-color: #0d1b2a; border-right: 2px solid #1b263b;"
  >
    <!-- Logo Section -->
     <!-- Logo -->
    <div class="d-flex align-items-center mb-4">
      <img
        src="../assets/inboxia-logo.png"
        alt="Inboxia Logo"
        style="height: 40px; margin-right: 10px;"
      />
    </div>

    <!-- Divider -->
    <hr class="border border-info opacity-50 mb-3" />

    <!-- Designtime Section -->
    <h6 class="text-uppercase text-secondary fw-bold small mb-2">Designtime</h6>
    <ul class="nav nav-pills flex-column mb-4">
      <li class="nav-item">
        <router-link to="/consumers" class="nav-link text-white" active-class="active">
          Consumers
        </router-link>
      </li>
      <li>
        <router-link to="/processors" class="nav-link text-white" active-class="active">
          Processors
        </router-link>
      </li>
      <li>
        <router-link to="/entities" class="nav-link text-white" active-class="active">
          Entities
        </router-link>
      </li>
      <li>
        <router-link to="/helpers" class="nav-link text-white" active-class="active">
          Helpers
        </router-link>
      </li>
    </ul>

    <!-- Divider -->
    <hr class="border border-info opacity-50 mb-3" />

    <!-- Runtime Section -->
    <h6 class="text-uppercase text-secondary fw-bold small mb-2">Runtime</h6>
    <ul class="nav nav-pills flex-column">
      <li>
        <router-link to="/inbox-events" class="nav-link text-white" active-class="active">
          Inbox Events
        </router-link>
      </li>
        <li>
          <router-link to="/entity-data" class="nav-link text-white" active-class="active">
            Entity Data
          </router-link>
        </li>
      <li>
        <router-link to="/outbox-events" class="nav-link text-white" active-class="active">
          Outbox Events
        </router-link>
      </li>
      <li>
        <router-link to="/executions" class="nav-link text-white" active-class="active">
          Executions
        </router-link>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.nav-link {
  border-radius: 0.375rem;
  margin-bottom: 0.25rem;
  transition: background 0.2s, color 0.2s;
}
.nav-link:hover {
  background-color: rgba(13, 110, 253, 0.3);
  color: #61dafb;
}
.nav-link.active {
  background-color: #0d6efd;
  color: #fff !important;
  font-weight: 600;
}
hr {
  border-width: 1px;
}
</style>
