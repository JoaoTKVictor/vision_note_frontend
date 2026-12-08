import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      children: [
        {
          path: '/home',
          component: () => import("@/views/HomeView.vue")
        },
        {
          path: '/note/:id',
          component: () => import("@/views/EditorView.vue")
        }
      ],
      component: () => import("@/layout/DefaultLayout.vue")
    }
  ],
});

router.beforeEach(async (to, from) => {
  const authStore = useAuthStore();
  if (to.path == "/") {
    return "/home";
  }
  authStore.verifyLogin();
  
  return true;
});

export default router
