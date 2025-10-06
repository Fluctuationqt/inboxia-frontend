<template>
  <form @submit.prevent="submitForm" class="bg-dark text-white p-4 rounded shadow-sm">

    <!-- Name -->
    <div class="mb-3">
      <label class="form-label">Name</label>
      <input
        v-model="form.name"
        type="text"
        required
        class="form-control bg-secondary text-white border-0"
      />
    </div>

    <!-- Type -->
    <div class="mb-3">
      <label class="form-label">Type</label>
      <select
        v-model="form.type"
        required
        class="form-select bg-secondary text-white border-0"
      >
        <option value="REST">REST</option>
        <option value="AMQP">AMQP</option>
      </select>
    </div>

    <!-- Settings -->
    <div class="mb-3">
      <label class="form-label">Settings (JSON)</label>
      <textarea
        v-model="settingsString"
        rows="4"
        class="form-control bg-secondary text-white border-0"
      ></textarea>
    </div>

    <!-- Buttons -->
    <div class="d-flex justify-content-end gap-2 mt-4">
      <button
        type="button"
        class="btn btn-outline-light"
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
</template>

<script setup lang="ts">
import { reactive, ref, watch } from "vue";
import type { Consumer } from "../types/Consumer";

const props = defineProps<{ consumer: Partial<Consumer> }>();
const emit = defineEmits<{
  (e: "save", consumer: Consumer): void;
  (e: "cancel"): void;
}>();

const form = reactive<Partial<Consumer>>({
  id: props.consumer.id,
  name: props.consumer.name ?? "",
  type: props.consumer.type ?? "REST",
  settings: props.consumer.settings ?? {},
});

const settingsString = ref(JSON.stringify(form.settings, null, 2));

// ✅ Watch prop changes (for edit mode)
watch(
  () => props.consumer,
  (newVal) => {
    form.id = newVal.id;
    form.name = newVal.name ?? "";
    form.type = newVal.type ?? "REST";
    form.settings = newVal.settings ?? {};
    settingsString.value = JSON.stringify(form.settings, null, 2);
  },
  { deep: true, immediate: true }
);

watch(settingsString, (val) => {
  try {
    form.settings = JSON.parse(val);
  } catch {
    // ignore invalid JSON
  }
});

function submitForm() {
  emit("save", form as Consumer);
}
</script>
