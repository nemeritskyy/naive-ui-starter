import { createRouter, createWebHistory } from "vue-router";
import type { RouteRecordRaw } from "vue-router";

const routes: RouteRecordRaw[] = [
  {
    path: "/",
    name: "auto-import-check",
    component: () => import("@/pages/AutoImportCheck.vue"),
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
