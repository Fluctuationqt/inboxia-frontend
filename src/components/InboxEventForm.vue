<template>
  <div class="container-fluid py-4">
    <form @submit.prevent="submitForm" class="bg-dark text-white p-4 rounded shadow-sm">
      <!-- Consumer ID (auto from backend, but shown for clarity) -->
      <div class="mb-3">
        <label class="form-label">Consumer ID</label>
        <input
          type="number"
          v-model.number="form.consumer"
          class="form-control bg-secondary text-white border-0"
          required
        />
      </div>

      <!-- Address -->
      <div class="mb-3">
        <label class="form-label">Address</label>
        <input
          v-model="form.address"
          class="form-control bg-secondary text-white border-0"
          required
        />
      </div>

      <!-- Payload -->
      <div class="mb-3">
        <label class="form-label">Payload</label>
        <textarea
          v-model="form.payload"
          rows="4"
          class="form-control bg-secondary text-white border-0"
          required
        ></textarea>
      </div>

      <!-- Linked Entities -->
      <div class="mb-3">
        <label class="form-label">Linked Entities (comma-separated IDs)</label>
        <input
          v-model="linkedEntitiesString"
          class="form-control bg-secondary text-white border-0"
        />
      </div>

      <!-- Processed -->
      <div class="form-check mb-3">
        <input
          type="checkbox"
          v-model="form.processed"
          class="form-check-input"
          id="processedCheck"
        />
        <label for="processedCheck" class="form-check-label">Processed</label>
      </div>

      <!-- Failure -->
      <div class="mb-3">
        <label class="form-label">Failure (optional)</label>
        <textarea
          v-model="form.failure"
          rows="2"
          class="form-control bg-secondary text-white border-0"
        ></textarea>
      </div>

      <!-- Buttons -->
      <div class="d-flex justify-content-end gap-2 mt-4">
        <button type="button" @click="emit('cancel')" class="btn btn-outline-light">
          Cancel
        </button>
        <button type="submit" class="btn btn-success">
          Save
        </button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, watch } from "vue";
import type { InboxEvent } from "../types/InboxEvent";

const props = defineProps<{ event: Partial<InboxEvent> }>();
const emit = defineEmits<{
  (e: "save", event: InboxEvent): void;
  (e: "cancel"): void;
}>();

const form = reactive<Partial<InboxEvent>>({
  id: props.event.id,
  consumer: props.event.consumer ?? 0,
  address: props.event.address ?? "",
  payload: props.event.payload ?? "",
  linkedEntities: props.event.linkedEntities ?? [],
  processed: props.event.processed ?? false,
  failure: props.event.failure ?? ""
});

const linkedEntitiesString = ref(form.linkedEntities?.join(",") ?? "");

// ✅ Watch for parent prop updates and re-sync local form
watch(
  () => props.event,
  (newVal) => {
    form.id = newVal.id;
    form.consumer = newVal.consumer ?? 0;
    form.address = newVal.address ?? "";
    form.payload = newVal.payload ?? "";
    form.linkedEntities = newVal.linkedEntities ?? [];
    form.processed = newVal.processed ?? false;
    form.failure = newVal.failure ?? "";
    linkedEntitiesString.value = form.linkedEntities.join(",");
  },
  { deep: true, immediate: true }
);

watch(linkedEntitiesString, (val) => {
  form.linkedEntities = val
    .split(",")
    .map((v) => v.trim())
    .filter((v) => v.length > 0)
    .map((v) => parseInt(v));
});

function submitForm() {
  emit("save", form as InboxEvent);
}
</script>
