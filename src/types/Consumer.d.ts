export interface Consumer {
    id?: number;
    name: string;
    type: "REST" | "AMQP";
    settings: Record<string, unknown>;
}
