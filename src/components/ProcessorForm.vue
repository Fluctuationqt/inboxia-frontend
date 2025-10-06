<template>
  <div class="container-fluid py-4">
    <form @submit.prevent="submitForm" class="bg-dark text-white p-4 rounded shadow-sm">
      <!-- Name -->
      <div class="mb-3">
        <label class="form-label">Name</label>
        <input
          v-model="form.name"
          class="form-control bg-secondary text-white border-0"
          required
        />
      </div>

      <!-- Consumes (Consumer ID) -->
      <div class="mb-3">
        <label class="form-label">Consumes (Consumer ID)</label>
        <input
          type="number"
          v-model.number="form.consumes"
          class="form-control bg-secondary text-white border-0"
          required
        />
      </div>

      <!-- 🧠 Monaco Editor for Definition -->
      <div class="mb-3">
        <label class="form-label">Definition (JavaScript)</label>
        <div ref="editorContainer" class="monaco-editor-container"></div>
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
import { reactive, watch, ref, onMounted, onBeforeUnmount } from "vue";
import loader from "@monaco-editor/loader"; // ✅ FIXED
import type { Processor } from "../types/Processor";

const props = defineProps<{ processor: Partial<Processor> }>();
const emit = defineEmits<{
  (e: "save", processor: any): void;
  (e: "cancel"): void;
}>();

const form = reactive<any>({
  id: props.processor.id,
  name: props.processor.name ?? "",
  consumes: props.processor.consumes ? (props.processor.consumes as any).id : null,
  definition: props.processor.definition ?? "",
});

const editorContainer = ref<HTMLDivElement | null>(null);
let editor: any = null;

watch(
  () => props.processor,
  (newVal) => {
    form.id = newVal.id;
    form.name = newVal.name ?? "";
    form.consumes = newVal.consumes ? (newVal.consumes as any).id : null;
    form.definition = newVal.definition ?? "";
    if (editor) editor.setValue(form.definition);
  },
  { deep: true, immediate: true }
);

onMounted(async () => {
  const monaco = await loader.init();

  monaco.languages.typescript.javascriptDefaults.setCompilerOptions({
    noLib: false,
    allowNonTsExtensions: true,
    target: monaco.languages.typescript.ScriptTarget.ESNext,
    checkJs: true,
  });

  // ✨ 1️⃣ Register extra type definitions for your JS APIs
  monaco.languages.typescript.javascriptDefaults.addExtraLib(`
    // Global objects available to scripts

    declare const inboxEvent: {
      id: number;
      consumer: number;
      address: string;
      payload: string;
      linkedEntities: number[];
      processed: boolean;
      failure?: string;
    };

    declare const db: {
      /** Execute a SQL statement directly against the processor DB */
      execute(sql: string): void;
    };

    declare const outbox: {
      /**
       * Publish an event to the outbox.
       * @param event { processor: number; address: string; payload: string; type?: string }
       */
      publish(event: {
        processor: number;
        address: string;
        payload: string;
        type?: string;
      }): void;
    };
  `, "inboxia-env.d.ts");

  monaco.editor.defineTheme("inboxia-dark", {
    base: "vs-dark",
    inherit: true,
    rules: [
      { token: "", background: "0d1b2a" },
      { token: "comment", foreground: "5b6b8c", fontStyle: "italic" },
      { token: "keyword", foreground: "0d6efd", fontStyle: "bold" }, // accent blue
      { token: "number", foreground: "61dafb" },
      { token: "string", foreground: "4cc9f0" },
      { token: "variable", foreground: "a8dadc" },
      { token: "type.identifier", foreground: "89c2d9" },
      { token: "delimiter", foreground: "dee2e6" },
    ],
    colors: {
      "editor.background": "#0f1f33", // slightly lighter than sidebar (#0d1b2a)
      "editor.foreground": "#e9ecef",
      "editor.lineHighlightBackground": "#1b263b55", // translucent blue-gray
      "editorGutter.background": "#0d1b2a",
      "editorLineNumber.foreground": "#5b6b8c",
      "editorCursor.foreground": "#61dafb",
      "editor.selectionBackground": "#1b263b99",
      "editor.inactiveSelectionBackground": "#1b263b55",
      "editorIndentGuide.background": "#1b263b",
      "editorIndentGuide.activeBackground": "#0d6efd",
      "editorBracketMatch.border": "#0d6efd",
    }
  });

  // ✨ 2️⃣ Create the editor
  editor = monaco.editor.create(editorContainer.value!, {
    value: form.definition,
    language: "javascript",
    theme: "inboxia-dark",
    automaticLayout: true,
    fontSize: 14,
    minimap: { enabled: false },
    wordBasedSuggestions: "allDocuments", // ✅ auto-suggest from everything
    quickSuggestions: { other: true, comments: true, strings: true }, // ✅ show as you type
    suggestOnTriggerCharacters: true, // ✅ enable dot-completion
    parameterHints: { enabled: true }, // ✅ show function signatures
  });

  // ✨ 3️⃣ Keep Monaco synced with form data
  editor.onDidChangeModelContent(() => {
    form.definition = editor.getValue();
  });
});

onBeforeUnmount(() => {
  if (editor) editor.dispose();
});

function submitForm() {
  emit("save", { ...form });
}
</script>


<style scoped>
.monaco-editor-container {
  height: 45vh; /* fills 65% of the visible height */
  border: 1px solid #1b263b;
  border-radius: 8px;
  overflow: hidden;
}

</style>
