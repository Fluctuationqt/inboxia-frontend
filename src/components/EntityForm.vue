<template>
  <div class="card bg-dark text-white shadow-lg max-w-lg mx-auto">
    <div class="card-body">
      <h2 class="card-title mb-4">Entity Form</h2>

      <form @submit.prevent="submitForm">
        <!-- Render all fields dynamically except ID -->
        <template v-for="field in Object.keys(form)" :key="field">
          <div v-if="field !== 'id'" class="mb-3">
            <label class="form-label text-capitalize">{{ field }}</label>
            <input
              v-model="form[field]"
              type="text"
              class="form-control"
            />
          </div>
        </template>

        <!-- Buttons -->
        <div class="d-flex justify-content-end gap-2">
          <button
            type="button"
            class="btn btn-secondary"
            @click="emit('cancel')"
          >
            Cancel
          </button>
          <button
            type="submit"
            class="btn btn-success"
          >
            Save
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive } from "vue";

const props = defineProps<{ entity: Record<string, any> }>();
const emit = defineEmits<{
  (e: "save", entity: any): void;
  (e: "cancel"): void;
}>();

// Create a reactive copy of entity props
const form = reactive({ ...props.entity });

function submitForm() {
  emit("save", form);
}
</script>
