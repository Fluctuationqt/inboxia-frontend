<template>
  <form @submit.prevent="submitForm" class="bg-dark text-white p-4 rounded shadow-sm">
    <!-- 🏷 Name -->
    <div class="mb-3">
      <label class="form-label">Name</label>
      <input
        v-model="form.name"
        class="form-control bg-secondary text-white border-0"
        required
      />
    </div>

    <!-- 🧩 Monaco Editor for JSON Definition -->
    <div class="mb-3">
      <label class="form-label">OData CSDL (JSON)</label>
      <div ref="editorContainer" class="monaco-editor-container"></div>
    </div>

    <!-- 🔄 Sync Status -->
    <div class="form-check mb-3">
      <input
        type="checkbox"
        v-model="form.isSynced"
        class="form-check-input"
        id="isSynced"
        disabled
      />
      <label for="isSynced" class="form-check-label">Synced</label>
    </div>

    <!-- 🎯 Buttons -->
    <div class="d-flex justify-content-end gap-2 mt-4">
      <button type="button" @click="emit('cancel')" class="btn btn-outline-light">
        Cancel
      </button>
      <button type="submit" class="btn btn-success">Save</button>
    </div>
  </form>
</template>

<script setup lang="ts">
import { reactive, watch, ref, onMounted, onBeforeUnmount } from "vue";
import loader from "@monaco-editor/loader";

interface UserEntity {
  id?: number;
  name: string;
  definition: string;
  isSynced: boolean;
}

const props = defineProps<{ entity: Partial<UserEntity> }>();
const emit = defineEmits<{ (e: "save", entity: UserEntity): void; (e: "cancel"): void }>();

const form = reactive<Partial<UserEntity>>({
  id: props.entity.id,
  name: props.entity.name ?? "",
  definition: props.entity.definition ?? "{\n  \"$Version\": \"4.0\",\n  \"MyNamespace\": { \"EntityTypes\": {} }\n}",
  isSynced: props.entity.isSynced ?? false,
});

const editorContainer = ref<HTMLDivElement | null>(null);
let editor: any = null;

// Watch for entity prop updates
watch(
  () => props.entity,
  (val) => {
    form.id = val.id;
    form.name = val.name ?? "";
    form.definition = val.definition ?? "";
    form.isSynced = val.isSynced ?? false;
    if (editor) editor.setValue(form.definition);
  },
  { immediate: true, deep: true }
);

onMounted(async () => {
  const monaco = await loader.init();

  // 🧠 Define Inboxia dark theme
  monaco.editor.defineTheme("inboxia-dark", {
    base: "vs-dark",
    inherit: true,
    rules: [
      { token: "", background: "0d1b2a" },
      { token: "number", foreground: "61dafb" },
      { token: "string", foreground: "4cc9f0" },
      { token: "keyword", foreground: "0d6efd", fontStyle: "bold" },
      { token: "delimiter", foreground: "dee2e6" },
    ],
    colors: {
      "editor.background": "#0f1f33",
      "editor.foreground": "#e9ecef",
      "editor.lineHighlightBackground": "#1b263b55",
      "editorGutter.background": "#0d1b2a",
      "editorLineNumber.foreground": "#5b6b8c",
      "editorCursor.foreground": "#61dafb",
      "editor.selectionBackground": "#1b263b99",
      "editor.inactiveSelectionBackground": "#1b263b55",
      "editorBracketMatch.border": "#0d6efd",
    },
  });

  // 🧩 Create Monaco Editor for JSON
  editor = monaco.editor.create(editorContainer.value!, {
    value: form.definition,
    language: "json",
    theme: "inboxia-dark",
    automaticLayout: true,
    fontSize: 14,
    minimap: { enabled: false },
    tabSize: 2,
    scrollBeyondLastLine: false,
    quickSuggestions: true,
  });

  // Keep form synced
  editor.onDidChangeModelContent(() => {
    form.definition = editor.getValue();
  });
});

onBeforeUnmount(() => {
  if (editor) editor.dispose();
});

function submitForm() {
  emit("save", form as UserEntity);
}
</script>

<style scoped>
.monaco-editor-container {
  height: 60vh;
  border: 2px solid #1b263b;
  border-radius: 8px;
  overflow: hidden;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.monaco-editor-container:focus-within {
  border-color: #0d6efd;
  box-shadow: 0 0 8px #0d6efd55;
}
</style>
