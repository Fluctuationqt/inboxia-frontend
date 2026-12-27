<template>
  <div class="container py-5">
    <EntityTable
      title="Inbox Events"
      :data="events"
      :columns="['id','consumer','address','processed']"
      :page="page"
      :page-size="pageSize"
      :total="total"
      @page-change="load"
      @add="goAdd"
      @edit="goEdit"
      @delete="deleteEvent"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import api from "../api/api";
import EntityTable from "../components/EntityTable.vue";
import type { InboxEvent } from "../types/InboxEvent";

const events = ref<InboxEvent[]>([]);
const total = ref(0);
const page = ref(1);
const pageSize = ref(10);

const router = useRouter();

async function load(newPage = page.value) {
  page.value = newPage;
  const res = await api.get(`/inbox-events?page=${page.value}&size=${pageSize.value}`);

  // ✅ Expecting backend response structure: { items, total, page, size }
  events.value = res.data.items;
  total.value = res.data.total;
}

onMounted(() => load());

function goAdd() {
  router.push("/inbox-events/new");
}

function goEdit(entity: InboxEvent) {
  router.push(`/inbox-events/${entity.id}`);
}

async function deleteEvent(entity: InboxEvent) {
  await api.delete(`/inbox-events/${entity.id}`);
  load(page.value);
}
</script>
