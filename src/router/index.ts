import { createRouter, createWebHistory } from "vue-router";

const routes = [
  {
    path: "/",
    component: () => import("@/layouts/index.vue"),
    redirect: "/earn",
    children: [
      {
        path: "/earn",
        name: "earn",
        component: () => import("@/views/earn/index.vue"),
      },
      {
        path: "/tasks",
        name: "tasks",
        component: () => import("@/views/tasks/index.vue"),
      },
      {
        path: "/status",
        name: "status",
        component: () => import("@/views/status/index.vue"),
      },
      {
        path: "/friends",
        name: "friends",
        component: () => import("@/views/friends/index.vue"),
      },
      {
        path: "/collection",
        name: "collection",
        component: () => import("@/views/collection/index.vue"),
      },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
