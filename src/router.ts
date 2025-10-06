import { createRouter, createWebHistory, type RouteRecordRaw } from "vue-router";
import Consumers from "./views/Consumers.vue";
import ConsumerEdit from "./views/ConsumerEdit.vue";
import InboxEvents from "./views/InboxEvents.vue";
import InboxEventEdit from "./views/InboxEventEdit.vue";
import Processors from "./views/Processors.vue";
import ProcessorEdit from "./views/ProcessorEdit.vue";
import Entities from "./views/Entities.vue"; 
import EntitiyEdit from "./views/EntityEdit.vue"; 
import OutboxEvents from "./views/OutboxEvents.vue";
import OutboxEventEdit from "./views/OutboxEventEdit.vue";
import EntityData from "./views/EntityData.vue";

const routes: RouteRecordRaw[] = [
  { path: "/", redirect: "/consumers" },
  { path: "/consumers", component: Consumers },
  { path: "/consumers/new", component: ConsumerEdit },
  { path: "/consumers/:id", component: ConsumerEdit },
  { path: "/inbox-events", component: InboxEvents },
  { path: "/inbox-events/new", component: InboxEventEdit },
  { path: "/inbox-events/:id", component: InboxEventEdit },
  { path: "/processors", component: Processors },
  { path: "/processors/new", component: ProcessorEdit },
  { path: "/processors/:id", component: ProcessorEdit },
  { path: "/entities", component: Entities },
  { path: "/entities/new", component: EntitiyEdit },
  { path: "/entities/:id", component: EntitiyEdit },
  { path: "/outbox-events", component: OutboxEvents },
  { path: "/outbox-events/new", component: OutboxEventEdit },
  { path: "/outbox-events/:id", component: OutboxEventEdit },
  { path: "/entity-data", component: EntityData, name: "Entity Data" },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
