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
          {{ id ? "Edit Consumer" : "Add Consumer" }}
        </h2>

        <ConsumerForm
          :consumer="form"
          @save="saveConsumer"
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
import ConsumerForm from "../components/ConsumerForm.vue";
import type { Consumer } from "../types/Consumer";

const route = useRoute();
const router = useRouter();
const id = route.params.id as string | undefined;

const form = ref<Partial<Consumer>>({});

onMounted(async () => {
  if (id) {
    const res = await api.get<Consumer>(`/consumers/${id}`);
    form.value = res.data;
  }
});

async function saveConsumer(entity: Consumer) {
  if (id) {
    await api.put(`/consumers/${id}`, entity);
  } else {
    await api.post("/consumers", entity);
  }
  router.push("/consumers");
}

function goBack() {
  router.push("/consumers");
}
</script>
