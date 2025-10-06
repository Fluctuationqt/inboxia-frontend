export interface OutboxEvent {
    id?: number;
    processor: number;
    address: string;
    payload: string;
    type: "REST" | "AMQP";
    processed: boolean;
    failure?: string;
}
