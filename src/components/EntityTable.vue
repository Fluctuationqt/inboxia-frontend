<template>
  <div class="card bg-dark text-white shadow-lg">
    <div class="card-body">
      <!-- Header with Add button -->
      <div class="d-flex justify-content-between align-items-center mb-4">
        <h3 class="card-title mb-0">{{ title }}</h3>
        <button @click="$emit('add')" class="btn btn-primary">
          + Add New
        </button>
      </div>

      <!-- Table -->
      <div class="table-responsive">
        <table class="table table-dark table-hover align-middle">
          <thead>
            <tr>
              <th
                v-for="col in columns"
                :key="col"
                class="text-uppercase small"
              >
                {{ col }}
              </th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in data" :key="row.id">
              <td v-for="col in columns" :key="col">{{ row[col] }}</td>
              <td>
                <button
                  @click="$emit('edit', row)"
                  class="btn btn-sm btn-primary me-2"
                >
                  Edit
                </button>
                <button
                  @click="$emit('delete', row)"
                  class="btn btn-sm btn-danger"
                >
                  Delete
                </button>
              </td>
            </tr>

            <tr v-if="!data.length">
              <td :colspan="columns.length + 1" class="text-center text-secondary py-4">
                No records found
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Pagination Footer -->
      <div
        v-if="total > 0"
        class="d-flex justify-content-between align-items-center mt-3 pt-2 border-top border-secondary"
      >
        <div class="text-secondary small">
          Showing page {{ page }} of {{ totalPages }} ({{ total }} total)
        </div>

        <nav>
          <ul class="pagination pagination-sm mb-0">
            <!-- Previous -->
            <li class="page-item" :class="{ disabled: page === 1 }">
              <button
                class="page-link bg-transparent text-white border-secondary"
                @click="$emit('page-change', page - 1)"
                :disabled="page === 1"
              >
                Previous
              </button>
            </li>

            <!-- Page Numbers -->
            <li
              v-for="p in visiblePages"
              :key="p"
              class="page-item"
              :class="{ active: p === page }"
            >
              <button
                class="page-link bg-transparent text-white border-secondary"
                @click="$emit('page-change', p)"
              >
                {{ p }}
              </button>
            </li>

            <!-- Next -->
            <li class="page-item" :class="{ disabled: page >= totalPages }">
              <button
                class="page-link bg-transparent text-white border-secondary"
                @click="$emit('page-change', page + 1)"
                :disabled="page >= totalPages"
              >
                Next
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";

const props = defineProps<{
  data: any[];
  columns: string[];
  title: string;
  page?: number;
  pageSize?: number;
  total?: number;
}>();

defineEmits(["add", "edit", "delete", "page-change"]);

const totalPages = computed(() => Math.ceil((props.total ?? 0) / (props.pageSize ?? 10)));

const visiblePages = computed(() => {
  const pages: number[] = [];
  const current = props.page ?? 1;
  const start = Math.max(1, current - 2);
  const end = Math.min(totalPages.value, start + 4);
  for (let i = start; i <= end; i++) pages.push(i);
  return pages;
});
</script>

<style scoped>
.page-item.active .page-link {
  background-color: #0d6efd;
  border-color: #0d6efd;
}
.page-link {
  cursor: pointer;
}
.page-link:disabled,
.page-item.disabled .page-link {
  opacity: 0.5;
  pointer-events: none;
}
</style>
