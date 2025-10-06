import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import api from "../api/api";
import EntityTable from "../components/EntityTable.vue";
const entities = ref([]);
const router = useRouter();
async function load() {
    const res = await api.get("/user-entities");
    entities.value = res.data;
}
onMounted(load);
function goAdd() {
    router.push("/entities/new");
}
function goEdit(entity) {
    router.push(`/entities/${entity.id}`);
}
async function deleteEntity(entity) {
    await api.delete(`/user-entities/${entity.id}`);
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
    title: "User Entities",
    data: (__VLS_ctx.entities),
    columns: (['id', 'name', 'isSynced']),
}));
const __VLS_1 = __VLS_0({
    ...{ 'onAdd': {} },
    ...{ 'onEdit': {} },
    ...{ 'onDelete': {} },
    title: "User Entities",
    data: (__VLS_ctx.entities),
    columns: (['id', 'name', 'isSynced']),
}, ...__VLS_functionalComponentArgsRest(__VLS_0));
let __VLS_3;
let __VLS_4;
const __VLS_5 = ({ add: {} },
    { onAdd: (__VLS_ctx.goAdd) });
const __VLS_6 = ({ edit: {} },
    { onEdit: (__VLS_ctx.goEdit) });
const __VLS_7 = ({ delete: {} },
    { onDelete: (__VLS_ctx.deleteEntity) });
// @ts-ignore
[entities, goAdd, goEdit, deleteEntity,];
var __VLS_2;
/** @type {__VLS_StyleScopedClasses['container']} */ ;
/** @type {__VLS_StyleScopedClasses['py-5']} */ ;
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
