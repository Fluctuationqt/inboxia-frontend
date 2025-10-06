import type { Consumer } from "./Consumer";
export interface Processor {
    id?: number;
    name: string;
    consumes: Consumer;
    definition?: string;
}
