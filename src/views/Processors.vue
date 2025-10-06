<template>
  <div class="container py-5">
    <EntityTable
      title="Processors"           
      :data="processors"
      :columns="['id','name']"
      @add="goAdd"
      @edit="goEdit"
      @delete="deleteProcessor"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import api from "../api/api";
import EntityTable from "../components/EntityTable.vue";
import type { Processor } from "../types/Processor";

const processors = ref<Processor[]>([]);
const router = useRouter();

async function load() {
  const res = await api.get<Processor[]>("/processors");
  processors.value = res.data;
}
onMounted(load);

function goAdd() {
  router.push("/processors/new");
}
function goEdit(entity: Processor) {
  router.push(`/processors/${entity.id}`);
}
async function deleteProcessor(entity: Processor) {
  await api.delete(`/processors/${entity.id}`);
  load();
}
</script>
