import { createRouter, createWebHistory } from "vue-router"
import HomeView from "./views/HomeView.vue"
import ProductView from "./views/ProductView.vue"

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/",
      component: HomeView,
      meta: { title: "Rhythmeta — Open tools for rhythm players" },
    },
    {
      path: "/maimaid",
      component: ProductView,
      props: { app: "maimaid" },
      meta: { title: "maimaid — Rhythmeta" },
    },
    {
      path: "/chunithmd",
      component: ProductView,
      props: { app: "chunithmd" },
      meta: { title: "chunithmd — Rhythmeta" },
    },
  ],
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, behavior: "auto" }
    return { top: 0 }
  },
})

router.afterEach((to) => {
  document.title = String(to.meta.title ?? "Rhythmeta")
})

export default router
