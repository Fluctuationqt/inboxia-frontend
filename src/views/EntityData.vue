<template>
  <div class="container py-4">
    <div class="card bg-dark text-white shadow-lg">
      <div class="card-body">
        <h3 class="text-info mb-4">Entity Data</h3>

        <!-- Table list -->
        <div v-if="!selectedTable">
          <h5 class="mb-3">Available Tables</h5>
          <ul class="list-group bg-dark">
            <li
              v-for="table in tables"
              :key="table"
              class="list-group-item list-group-item-action bg-secondary text-white border-0 mb-1 rounded"
              style="cursor: pointer;"
              @click="selectTable(table)"
            >
              {{ table }}
            </li>
          </ul>
        </div>

        <!-- Table data -->
        <div v-else>
          <div class="d-flex justify-content-between align-items-center mb-3">
            <h5 class="text-info mb-0">{{ selectedTable }}</h5>
            <button class="btn btn-outline-light btn-sm" @click="selectedTable = null">
              ← Back
            </button>
          </div>

          <div v-if="rows.length === 0" class="text-muted">No data found.</div>

          <div v-else class="table-responsive">
            <table class="table table-dark table-striped table-hover table-sm">
              <thead>
                <tr>
                  <th v-for="col in columns" :key="col">{{ col }}</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(row, i) in rows" :key="i">
                  <td v-for="col in columns" :key="col">{{ row[col] }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import api from "../api/api";

const tables = ref<string[]>([]);
const selectedTable = ref<string | null>(null);
const rows = ref<Record<string, any>[]>([]);
const columns = ref<string[]>([]);

async function loadTables() {
  const res = await api.get<string[]>("/user-entities/data/tables");
  tables.value = res.data;
}

async function selectTable(table: string) {
  selectedTable.value = table;
  const res = await api.get(`/user-entities/data/${table}`);
  rows.value = res.data;
  columns.value = rows.value.length ? Object.keys(rows.value[0]) : [];
}

onMounted(loadTables);
</script>
