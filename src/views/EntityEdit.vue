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
          {{ id ? "Edit Entity" : "Add Entity" }}
        </h2>

        <UserEntityForm
          :entity="form"
          @save="saveEntity"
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
import UserEntityForm from "../components/UserEntityForm.vue";

const route = useRoute();
const router = useRouter();
const id = route.params.id as string | undefined;
const form = ref({});

onMounted(async () => {
  if (id) {
    const res = await api.get(`/user-entities/${id}`);
    form.value = res.data;
  }
});

async function saveEntity(entity: any) {
  if (id) {
    await api.put(`/user-entities/${id}`, entity);
  } else {
    await api.post("/user-entities", entity);
  }
  router.push("/entities");
}

function goBack() {
  router.push("/entities");
}
</script>
