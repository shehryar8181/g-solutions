import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },

    {
      path: '/about',
      name: 'about',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/AboutView.vue'),
    },

    {
      path: '/services',
      name: 'services',
      component: () => import('../views/ServicesView.vue'),
    },

    {
      path: '/service_detail',
      name: 'service_detail',
      component: () => import('../views/ServiceDetail.vue'),
    },

    {
      path: '/our_team',
      name: 'our_team',
      component: () => import('../views/TeamView.vue'),
    },

    {
      path: '/portfolio',
      name: 'portfolio',
      component: () => import('../views/PortfolioView.vue'),
    },

    {
      path: '/contact',
      name: 'contact',
      component: () => import('../views/ContactView.vue'),
    },
    {

      path: '/project-detail',
      name: 'project-detail',
      component: () => import('../views/ProjectDetailView.vue'),
    },
  ],

  scrollBehavior() {
    return {
      top: 0,
      left: 0
    };
  }
})

export default router
