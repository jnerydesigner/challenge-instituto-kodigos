import { createRouter, createWebHistory } from "vue-router";
import { useAuthStore } from "../stores/auth.store";

import WorkOrdersView from "../pages/WorkOrdersView.vue";
import WorkOrderFormView from "../pages/WorkOrderFormView.vue";
import LoginView from "../pages/LoginView.vue";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", redirect: "/work-orders" },
    { path: "/login", component: LoginView },

    {
      path: "/work-orders",
      component: WorkOrdersView,
      // meta: { requiresAuth: true },
    },
    {
      path: "/work-orders/new",
      component: WorkOrderFormView,
      // meta: { requiresAuth: true },
    },
    {
      path: "/work-orders/:id",
      component: WorkOrderFormView,
      // meta: { requiresAuth: true },
    },
  ],
});

router.beforeEach((to) => {
  const auth = useAuthStore();

  if (to.meta.requiresAuth && !auth.isAuthenticated) return "/login";
  if (to.path === "/login" && auth.isAuthenticated) return "/work-orders";
});

export default router;
