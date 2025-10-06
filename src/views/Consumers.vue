<template>
  <div class="container py-5">
    <EntityTable
      title="Consumers"
      :data="consumers"
      :columns="['id','name','type']"
      :page="page"
      :page-size="pageSize"
      :total="total"
      @page-change="load"
      @add="goAdd"
      @edit="goEdit"
      @delete="deleteConsumer"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import api from "../api/api";
import EntityTable from "../components/EntityTable.vue";
import type { Consumer } from "../types/Consumer";

const consumers = ref<Consumer[]>([]);
const total = ref(0);
const page = ref(1);
const pageSize = ref(10);

const router = useRouter();

async function load(newPage = page.value) {
  page.value = newPage;
  const res = await api.get(`/consumers?page=${page.value}&size=${pageSize.value}`);
  consumers.value = res.data.items;
  total.value = res.data.total;
}

onMounted(() => load());

function goAdd() {
  router.push("/consumers/new");
}

function goEdit(entity: Consumer) {
  router.push(`/consumers/${entity.id}`);
}

async function deleteConsumer(entity: Consumer) {
  await api.delete(`/consumers/${entity.id}`);
  load(page.value);
}
</script>
