<template>
  <div
    class="container-fluid py-4 d-flex justify-content-center align-items-start"
    style="min-height: 100vh;"
  >
    <div
      class="card bg-dark text-white shadow-lg w-100"
      style="max-width: 80rem; min-height: 85vh;"
    >
      <div class="card-body">
        <h2 class="text-info mb-4">
          {{ id ? "Edit Outbox Event" : "Add Outbox Event" }}
        </h2>

        <OutboxEventForm
          :event="form"
          @save="saveEvent"
          @cancel="goBack"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import api from "../api/api";
import OutboxEventForm from "../components/OutboxEventForm.vue";
import type { OutboxEvent } from "../types/OutboxEvent";

const route = useRoute();
const router = useRouter();
const id = route.params.id as string | undefined;
const form = ref<Partial<OutboxEvent>>({});

onMounted(async () => {
  if (id) {
    const res = await api.get<OutboxEvent>(`/outbox-events/${id}`);
    form.value = res.data;
  }
});

async function saveEvent(entity: OutboxEvent) {
  if (id) {
    await api.put(`/outbox-events/${id}`, entity);
  } else {
    await api.post("/outbox-events", entity);
  }
  router.push("/outbox-events");
}

function goBack() {
  router.push("/outbox-events");
}
</script>
