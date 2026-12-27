<template>
  <div class="container py-5">
    <!-- Optional: Page size selector -->
    <div class="d-flex justify-content-end mb-3">
      <div class="input-group input-group-sm" style="width: auto;">
        <label class="input-group-text bg-dark text-white border-secondary">Page size</label>
        <select
          v-model="size"
          @change="load(1)"
          class="form-select bg-dark text-white border-secondary"
        >
          <option v-for="n in [5, 10, 20, 50]" :key="n" :value="n">{{ n }}</option>
        </select>
      </div>
    </div>

    <EntityTable
      title="Processors"
      :data="processors"
      :columns="['id', 'name']"
      :page="page"
      :pageSize="size"
      :total="total"
      @add="goAdd"
      @edit="goEdit"
      @delete="deleteProcessor"
      @page-change="load"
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

// 🔢 Pagination state
const page = ref(1);
const size = ref(10);
const total = ref(0);

// 🔄 Load processors (paginated)
async function load(newPage?: number) {
  if (newPage) page.value = newPage;

  try {
    const res = await api.get(`/processors?page=${page.value}&size=${size.value}`);
    const data = res.data;

    // backend returns PaginatedResponse { items, total, page, size }
    processors.value = data.items ?? data.content ?? [];
    total.value = data.total ?? data.totalElements ?? 0;
  } catch (err) {
    console.error("Failed to load processors:", err);
  }
}

// 🚀 Initial load
onMounted(() => load());

// 🧭 Navigation actions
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

<style scoped>
select.form-select {
  cursor: pointer;
}
</style>
