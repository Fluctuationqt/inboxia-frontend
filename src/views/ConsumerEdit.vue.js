import { ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import api from "../api/api";
import ConsumerForm from "../components/ConsumerForm.vue";
const route = useRoute();
const router = useRouter();
const id = route.params.id;
const form = ref({});
onMounted(async () => {
    if (id) {
        const res = await api.get(`/consumers/${id}`);
        form.value = res.data;
    }
});
async function saveConsumer(entity) {
    if (id) {
        await api.put(`/consumers/${id}`, entity);
    }
    else {
        await api.post("/consumers", entity);
    }
    router.push("/consumers");
}
function goBack() {
    router.push("/consumers");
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
    ...{ class: "container-fluid py-4 d-flex justify-content-center align-items-start" },
    ...{ style: {} },
});
__VLS_asFunctionalElement(__VLS_elements.div, __VLS_elements.div)({
    ...{ class: "card bg-dark text-white shadow-lg w-100" },
    ...{ style: {} },
});
__VLS_asFunctionalElement(__VLS_elements.div, __VLS_elements.div)({
    ...{ class: "card-body" },
});
__VLS_asFunctionalElement(__VLS_elements.h2, __VLS_elements.h2)({
    ...{ class: "text-info mb-4" },
});
(__VLS_ctx.id ? "Edit Consumer" : "Add Consumer");
// @ts-ignore
[id,];
/** @type {[typeof ConsumerForm, ]} */ ;
// @ts-ignore
const __VLS_0 = __VLS_asFunctionalComponent(ConsumerForm, new ConsumerForm({
    ...{ 'onSave': {} },
    ...{ 'onCancel': {} },
    consumer: (__VLS_ctx.form),
}));
const __VLS_1 = __VLS_0({
    ...{ 'onSave': {} },
    ...{ 'onCancel': {} },
    consumer: (__VLS_ctx.form),
}, ...__VLS_functionalComponentArgsRest(__VLS_0));
let __VLS_3;
let __VLS_4;
const __VLS_5 = ({ save: {} },
    { onSave: (__VLS_ctx.saveConsumer) });
const __VLS_6 = ({ cancel: {} },
    { onCancel: (__VLS_ctx.goBack) });
// @ts-ignore
[form, saveConsumer, goBack,];
var __VLS_2;
/** @type {__VLS_StyleScopedClasses['container-fluid']} */ ;
/** @type {__VLS_StyleScopedClasses['py-4']} */ ;
/** @type {__VLS_StyleScopedClasses['d-flex']} */ ;
/** @type {__VLS_StyleScopedClasses['justify-content-center']} */ ;
/** @type {__VLS_StyleScopedClasses['align-items-start']} */ ;
/** @type {__VLS_StyleScopedClasses['card']} */ ;
/** @type {__VLS_StyleScopedClasses['bg-dark']} */ ;
/** @type {__VLS_StyleScopedClasses['text-white']} */ ;
/** @type {__VLS_StyleScopedClasses['shadow-lg']} */ ;
/** @type {__VLS_StyleScopedClasses['w-100']} */ ;
/** @type {__VLS_StyleScopedClasses['card-body']} */ ;
/** @type {__VLS_StyleScopedClasses['text-info']} */ ;
/** @type {__VLS_StyleScopedClasses['mb-4']} */ ;
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
