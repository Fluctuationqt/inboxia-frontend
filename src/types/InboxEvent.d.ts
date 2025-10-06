export interface InboxEvent {
    id?: number;
    consumer: number;
    address: string;
    payload: string;
    linkedEntities: number[];
    processed: boolean;
    failure?: string;
}
