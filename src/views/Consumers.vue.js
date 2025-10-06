import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import api from "../api/api";
import EntityTable from "../components/EntityTable.vue";
const consumers = ref([]);
const router = useRouter();
async function load() {
    const res = await api.get("/consumers");
    consumers.value = res.data;
}
onMounted(load);
function goAdd() {
    router.push("/consumers/new");
}
function goEdit(entity) {
    router.push(`/consumers/${entity.id}`);
}
async function deleteConsumer(entity) {
    await api.delete(`/consumers/${entity.id}`);
    load();
}
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {
    ...{},
    ...{},
};
let __VLS_elements;
let __VLS_components;
let __VLS_directives;
__VLS_asFunctionalElement(__VLS_elements.div, __VLS_elements.div)({
    ...{ class: "container py-5" },
});
/** @type {[typeof EntityTable, ]} */ ;
// @ts-ignore
const __VLS_0 = __VLS_asFunctionalComponent(EntityTable, new EntityTable({
    ...{ 'onAdd': {} },
    ...{ 'onEdit': {} },
    ...{ 'onDelete': {} },
    title: "Consumers",
    data: (__VLS_ctx.consumers),
    columns: (['id', 'name', 'type']),
}));
const __VLS_1 = __VLS_0({
    ...{ 'onAdd': {} },
    ...{ 'onEdit': {} },
    ...{ 'onDelete': {} },
    title: "Consumers",
    data: (__VLS_ctx.consumers),
    columns: (['id', 'name', 'type']),
}, ...__VLS_functionalComponentArgsRest(__VLS_0));
let __VLS_3;
let __VLS_4;
const __VLS_5 = ({ add: {} },
    { onAdd: (__VLS_ctx.goAdd) });
const __VLS_6 = ({ edit: {} },
    { onEdit: (__VLS_ctx.goEdit) });
const __VLS_7 = ({ delete: {} },
    { onDelete: (__VLS_ctx.deleteConsumer) });
// @ts-ignore
[consumers, goAdd, goEdit, deleteConsumer,];
var __VLS_2;
/** @type {__VLS_StyleScopedClasses['container']} */ ;
/** @type {__VLS_StyleScopedClasses['py-5']} */ ;
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
