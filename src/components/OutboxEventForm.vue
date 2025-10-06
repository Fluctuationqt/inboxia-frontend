<template>
  <div class="container-fluid py-4">
    <form @submit.prevent="submitForm" class="bg-dark text-white p-4 rounded shadow-sm">
      <!-- Processor ID -->
      <div class="mb-3">
        <label class="form-label">Processor ID</label>
        <input
          type="number"
          v-model.number="form.processor"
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

      <!-- Type -->
      <div class="mb-3">
        <label class="form-label">Type</label>
        <select
          v-model="form.type"
          class="form-select bg-secondary text-white border-0"
          required
        >
          <option value="REST">REST</option>
          <option value="AMQP">AMQP</option>
        </select>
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
import { reactive, watch } from "vue";

export interface OutboxEvent {
  id?: number;
  processor: number;
  address: string;
  payload: string;
  type: "REST" | "AMQP";
  processed: boolean;
  failure?: string;
}

const props = defineProps<{ event: Partial<OutboxEvent> }>();
const emit = defineEmits<{
  (e: "save", event: OutboxEvent): void;
  (e: "cancel"): void;
}>();

const form = reactive<Partial<OutboxEvent>>({
  id: props.event.id,
  processor: props.event.processor ?? 0,
  address: props.event.address ?? "",
  payload: props.event.payload ?? "",
  type: props.event.type ?? "REST",
  processed: props.event.processed ?? false,
  failure: props.event.failure ?? ""
});

watch(
  () => props.event,
  (val) => Object.assign(form, val),
  { deep: true, immediate: true }
);

function submitForm() {
  emit("save", form as OutboxEvent);
}
</script>
