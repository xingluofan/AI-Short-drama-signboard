import { createRouter, createWebHistory } from 'vue-router';
import Dashboard from '../pages/Dashboard.vue';
import Assets from '../pages/Assets.vue';
import Storyboard from '../pages/Storyboard.vue';
import Manual from '../pages/Manual.vue';

const routes = [
  { path: '/', redirect: '/dashboard' },
  { path: '/dashboard', component: Dashboard, name: 'Dashboard' },
  { path: '/assets', component: Assets, name: 'Assets' },
  { path: '/storyboard', component: Storyboard, name: 'Storyboard' },
  { path: '/manual', component: Manual, name: 'Manual' }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;