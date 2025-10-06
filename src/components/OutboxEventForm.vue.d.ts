export interface OutboxEvent {
    id?: number;
    processor: number;
    address: string;
    payload: string;
    type: "REST" | "AMQP";
    processed: boolean;
    failure?: string;
}
type __VLS_Props = {
    event: Partial<OutboxEvent>;
};
declare const __VLS_export: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {} & {
    cancel: () => any;
    save: (event: OutboxEvent) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{
    onCancel?: (() => any) | undefined;
    onSave?: ((event: OutboxEvent) => any) | undefined;
}>, {}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
