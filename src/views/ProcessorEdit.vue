<template>
  <div class="container-fluid py-4 d-flex justify-content-center align-items-start" style="min-height: 100vh;">
    <div
      class="card bg-dark text-white shadow-lg w-100"
      style="max-width: 80rem; min-height: 85vh;"
    >
      <div class="card-body">
        <h2 class="text-info mb-4">
          {{ id ? "Edit Processor" : "Add Processor" }}
        </h2>

        <ProcessorForm
          :processor="form"
          @save="saveProcessor"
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
import ProcessorForm from "../components/ProcessorForm.vue";
import type { Processor } from "../types/Processor";

const route = useRoute();
const router = useRouter();
const id = route.params.id as string | undefined;

const form = ref<Partial<Processor>>({});

onMounted(async () => {
  if (id) {
    const res = await api.get<Processor>(`/processors/${id}`);
    form.value = res.data;
  }
});

async function saveProcessor(entity: any) {
  if (id) {
    await api.put(`/processors/${id}`, entity);
  } else {
    await api.post("/processors", entity);
  }
  router.push("/processors");
}

function goBack() {
  router.push("/processors");
}
</script>
