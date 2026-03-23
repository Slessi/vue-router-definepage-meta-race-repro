import { createRouter, createWebHistory } from "vue-router";
import { routes } from "vue-router/auto-routes";
import { handleHotUpdate } from "vue-router/auto-routes";

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to) => {
  for (const record of to.matched) {
    console.log(record.meta);
  }
});

// This will update routes at runtime without reloading the page
if (import.meta.hot) {
  handleHotUpdate(router);
}

export default router;
