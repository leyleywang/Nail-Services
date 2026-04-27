import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@/views/HomeView.vue'),
    },
    {
      path: '/artists',
      name: 'artists',
      component: () => import('@/views/ArtistsView.vue'),
    },
    {
      path: '/artist/:id',
      name: 'artist-detail',
      component: () => import('@/views/ArtistDetailView.vue'),
    },
    {
      path: '/bookings',
      name: 'bookings',
      component: () => import('@/views/BookingsView.vue'),
    },
    {
      path: '/booking/new',
      name: 'booking-create',
      component: () => import('@/views/BookingCreateView.vue'),
    },
    {
      path: '/profile',
      name: 'profile',
      component: () => import('@/views/ProfileView.vue'),
    },
    {
      path: '/profile/edit',
      name: 'profile-edit',
      component: () => import('@/views/ProfileEditView.vue'),
    },
    {
      path: '/after-sales',
      name: 'after-sales',
      component: () => import('@/views/AfterSalesView.vue'),
    },
    {
      path: '/after-sales/create',
      name: 'after-sales-create',
      component: () => import('@/views/AfterSalesCreateView.vue'),
    },
    {
      path: '/care-tips',
      name: 'care-tips',
      component: () => import('@/views/CareTipsView.vue'),
    },
  ],
})

export default router
