<template>
  <div class="container py-5">
    <EntityTable
      title="User Entities"
      :data="entities"
      :columns="['id', 'name', 'isSynced']"
      @add="goAdd"
      @edit="goEdit"
      @delete="deleteEntity"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import api from "../api/api";
import EntityTable from "../components/EntityTable.vue";

interface UserEntity {
  id: number;
  name: string;
  definition: string;
  isSynced: boolean;
}

const entities = ref<UserEntity[]>([]);
const router = useRouter();

async function load() {
  const res = await api.get<UserEntity[]>("/user-entities");
  entities.value = res.data;
}

onMounted(load);

function goAdd() {
  router.push("/entities/new");
}

function goEdit(entity: UserEntity) {
  router.push(`/entities/${entity.id}`);
}

async function deleteEntity(entity: UserEntity) {
  await api.delete(`/user-entities/${entity.id}`);
  load();
}
</script>
