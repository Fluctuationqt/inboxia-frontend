<template>
  <div class="container py-5">
    <EntityTable
      title="User Entities"
      :data="entities"
      :columns="['id', 'name', 'isSynced']"
      :page="page"
      :page-size="size"
      :total="total"
      @add="goAdd"
      @edit="goEdit"
      @delete="deleteEntity"
      @page-change="changePage"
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
const total = ref(0);
const page = ref(1);
const size = ref(10);

const router = useRouter();

/**
 * Loads a specific page of entities.
 */
async function load() {
  try {
    const res = await api.get("/user-entities", {
      params: { page: page.value, size: size.value }
    });

    // Our backend returns a PaginatedResponse
    entities.value = res.data.items;
    total.value = res.data.total;
  } catch (err) {
    console.error("Failed to load user entities", err);
  }
}

onMounted(load);

function changePage(newPage: number) {
  page.value = newPage;
  load();
}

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
