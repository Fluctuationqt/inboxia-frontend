<template>
  <div class="container py-5">
    <EntityTable
      title="Inbox Events"
      :data="events"
      :columns="['id','consumer','address','processed']"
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
const router = useRouter();

async function load() {
  const res = await api.get<InboxEvent[]>("/inbox-events");
  events.value = res.data;
}
onMounted(load);

function goAdd() {
  router.push("/inbox-events/new");
}
function goEdit(entity: InboxEvent) {
  router.push(`/inbox-events/${entity.id}`);
}

async function deleteEvent(entity: InboxEvent) {
  await api.delete(`/inbox-events/${entity.id}`);
  load();
}
</script>
