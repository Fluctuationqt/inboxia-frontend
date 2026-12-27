<template>
  <div class="container py-5">
    <EntityTable
      title="Outbox Events"
      :data="events"
      :columns="['id','processor','address','type','processed']"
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

interface OutboxEvent {
  id?: number;
  processor: number;
  address: string;
  payload: string;
  type: "REST" | "AMQP";
  processed: boolean;
  failure?: string;
}

const events = ref<OutboxEvent[]>([]);
const router = useRouter();

async function load() {
  const res = await api.get<{ items: OutboxEvent[] }>("/outbox-events");
  events.value = res.data.items;
}

onMounted(load);

function goAdd() {
  router.push("/outbox-events/new");
}
function goEdit(entity: OutboxEvent) {
  router.push(`/outbox-events/${entity.id}`);
}
async function deleteEvent(entity: OutboxEvent) {
  await api.delete(`/outbox-events/${entity.id}`);
  load();
}
</script>
