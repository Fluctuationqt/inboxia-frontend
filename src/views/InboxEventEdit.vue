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
          {{ id ? "Edit Inbox Event" : "Add Inbox Event" }}
        </h2>

        <InboxEventForm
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
import InboxEventForm from "../components/InboxEventForm.vue";
import type { InboxEvent } from "../types/InboxEvent";

const route = useRoute();
const router = useRouter();
const id = route.params.id as string | undefined;

const form = ref<Partial<InboxEvent>>({});

onMounted(async () => {
  if (id) {
    const res = await api.get<InboxEvent>(`/inbox-events/${id}`);
    form.value = res.data;
  }
});

async function saveEvent(entity: InboxEvent) {
  if (id) {
    await api.put(`/inbox-events/${id}`, entity);
  } else {
    await api.post("/inbox-events", entity);
  }
  router.push("/inbox-events");
}

function goBack() {
  router.push("/inbox-events");
}
</script>
