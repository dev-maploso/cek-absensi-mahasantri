import { createRouter, createWebHistory } from "vue-router";

import AttendanceView from "@/views/attendance/AttendanceView.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),

  routes: [
    {
      path: "/",
      name: "attendance",
      component: AttendanceView,
      meta: {
        title: "Rekap Absensi Mahasantri",
      },
    },

    {
      path: "/:pathMatch(.*)*",
      redirect: "/",
    },
  ],

  scrollBehavior() {
    return {
      top: 0,
    };
  },
});

router.beforeEach((to) => {
  document.title = (to.meta.title as string) ?? "Rekap Absensi";
});

export default router;