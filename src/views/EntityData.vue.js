import { ref, onMounted } from "vue";
import api from "../api/api";
const tables = ref([]);
const selectedTable = ref(null);
const rows = ref([]);
const columns = ref([]);
async function loadTables() {
    const res = await api.get("/user-entities/data/tables");
    tables.value = res.data;
}
async function selectTable(table) {
    selectedTable.value = table;
    const res = await api.get(`/user-entities/data/${table}`);
    rows.value = res.data;
    columns.value = rows.value.length ? Object.keys(rows.value[0]) : [];
}
onMounted(loadTables);
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {
    ...{},
    ...{},
};
let __VLS_elements;
let __VLS_components;
let __VLS_directives;
__VLS_asFunctionalElement(__VLS_elements.div, __VLS_elements.div)({
    ...{ class: "container py-4" },
});
__VLS_asFunctionalElement(__VLS_elements.div, __VLS_elements.div)({
    ...{ class: "card bg-dark text-white shadow-lg" },
});
__VLS_asFunctionalElement(__VLS_elements.div, __VLS_elements.div)({
    ...{ class: "card-body" },
});
__VLS_asFunctionalElement(__VLS_elements.h3, __VLS_elements.h3)({
    ...{ class: "text-info mb-4" },
});
if (!__VLS_ctx.selectedTable) {
    // @ts-ignore
    [selectedTable,];
    __VLS_asFunctionalElement(__VLS_elements.div, __VLS_elements.div)({});
    __VLS_asFunctionalElement(__VLS_elements.h5, __VLS_elements.h5)({
        ...{ class: "mb-3" },
    });
    __VLS_asFunctionalElement(__VLS_elements.ul, __VLS_elements.ul)({
        ...{ class: "list-group bg-dark" },
    });
    for (const [table] of __VLS_getVForSourceType((__VLS_ctx.tables))) {
        // @ts-ignore
        [tables,];
        __VLS_asFunctionalElement(__VLS_elements.li, __VLS_elements.li)({
            ...{ onClick: (...[$event]) => {
                    if (!(!__VLS_ctx.selectedTable))
                        return;
                    __VLS_ctx.selectTable(table);
                    // @ts-ignore
                    [selectTable,];
                } },
            key: (table),
            ...{ class: "list-group-item list-group-item-action bg-secondary text-white border-0 mb-1 rounded" },
            ...{ style: {} },
        });
        (table);
    }
}
else {
    __VLS_asFunctionalElement(__VLS_elements.div, __VLS_elements.div)({});
    __VLS_asFunctionalElement(__VLS_elements.div, __VLS_elements.div)({
        ...{ class: "d-flex justify-content-between align-items-center mb-3" },
    });
    __VLS_asFunctionalElement(__VLS_elements.h5, __VLS_elements.h5)({
        ...{ class: "text-info mb-0" },
    });
    (__VLS_ctx.selectedTable);
    // @ts-ignore
    [selectedTable,];
    __VLS_asFunctionalElement(__VLS_elements.button, __VLS_elements.button)({
        ...{ onClick: (...[$event]) => {
                if (!!(!__VLS_ctx.selectedTable))
                    return;
                __VLS_ctx.selectedTable = null;
                // @ts-ignore
                [selectedTable,];
            } },
        ...{ class: "btn btn-outline-light btn-sm" },
    });
    if (__VLS_ctx.rows.length === 0) {
        // @ts-ignore
        [rows,];
        __VLS_asFunctionalElement(__VLS_elements.div, __VLS_elements.div)({
            ...{ class: "text-muted" },
        });
    }
    else {
        __VLS_asFunctionalElement(__VLS_elements.div, __VLS_elements.div)({
            ...{ class: "table-responsive" },
        });
        __VLS_asFunctionalElement(__VLS_elements.table, __VLS_elements.table)({
            ...{ class: "table table-dark table-striped table-hover table-sm" },
        });
        __VLS_asFunctionalElement(__VLS_elements.thead, __VLS_elements.thead)({});
        __VLS_asFunctionalElement(__VLS_elements.tr, __VLS_elements.tr)({});
        for (const [col] of __VLS_getVForSourceType((__VLS_ctx.columns))) {
            // @ts-ignore
            [columns,];
            __VLS_asFunctionalElement(__VLS_elements.th, __VLS_elements.th)({
                key: (col),
            });
            (col);
        }
        __VLS_asFunctionalElement(__VLS_elements.tbody, __VLS_elements.tbody)({});
        for (const [row, i] of __VLS_getVForSourceType((__VLS_ctx.rows))) {
            // @ts-ignore
            [rows,];
            __VLS_asFunctionalElement(__VLS_elements.tr, __VLS_elements.tr)({
                key: (i),
            });
            for (const [col] of __VLS_getVForSourceType((__VLS_ctx.columns))) {
                // @ts-ignore
                [columns,];
                __VLS_asFunctionalElement(__VLS_elements.td, __VLS_elements.td)({
                    key: (col),
                });
                (row[col]);
            }
        }
    }
}
/** @type {__VLS_StyleScopedClasses['container']} */ ;
/** @type {__VLS_StyleScopedClasses['py-4']} */ ;
/** @type {__VLS_StyleScopedClasses['card']} */ ;
/** @type {__VLS_StyleScopedClasses['bg-dark']} */ ;
/** @type {__VLS_StyleScopedClasses['text-white']} */ ;
/** @type {__VLS_StyleScopedClasses['shadow-lg']} */ ;
/** @type {__VLS_StyleScopedClasses['card-body']} */ ;
/** @type {__VLS_StyleScopedClasses['text-info']} */ ;
/** @type {__VLS_StyleScopedClasses['mb-4']} */ ;
/** @type {__VLS_StyleScopedClasses['mb-3']} */ ;
/** @type {__VLS_StyleScopedClasses['list-group']} */ ;
/** @type {__VLS_StyleScopedClasses['bg-dark']} */ ;
/** @type {__VLS_StyleScopedClasses['list-group-item']} */ ;
/** @type {__VLS_StyleScopedClasses['list-group-item-action']} */ ;
/** @type {__VLS_StyleScopedClasses['bg-secondary']} */ ;
/** @type {__VLS_StyleScopedClasses['text-white']} */ ;
/** @type {__VLS_StyleScopedClasses['border-0']} */ ;
/** @type {__VLS_StyleScopedClasses['mb-1']} */ ;
/** @type {__VLS_StyleScopedClasses['rounded']} */ ;
/** @type {__VLS_StyleScopedClasses['d-flex']} */ ;
/** @type {__VLS_StyleScopedClasses['justify-content-between']} */ ;
/** @type {__VLS_StyleScopedClasses['align-items-center']} */ ;
/** @type {__VLS_StyleScopedClasses['mb-3']} */ ;
/** @type {__VLS_StyleScopedClasses['text-info']} */ ;
/** @type {__VLS_StyleScopedClasses['mb-0']} */ ;
/** @type {__VLS_StyleScopedClasses['btn']} */ ;
/** @type {__VLS_StyleScopedClasses['btn-outline-light']} */ ;
/** @type {__VLS_StyleScopedClasses['btn-sm']} */ ;
/** @type {__VLS_StyleScopedClasses['text-muted']} */ ;
/** @type {__VLS_StyleScopedClasses['table-responsive']} */ ;
/** @type {__VLS_StyleScopedClasses['table']} */ ;
/** @type {__VLS_StyleScopedClasses['table-dark']} */ ;
/** @type {__VLS_StyleScopedClasses['table-striped']} */ ;
/** @type {__VLS_StyleScopedClasses['table-hover']} */ ;
/** @type {__VLS_StyleScopedClasses['table-sm']} */ ;
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
