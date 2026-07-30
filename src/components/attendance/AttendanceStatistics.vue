<script setup lang="ts">
import { computed } from "vue";
import { useAttendanceStore } from "@/stores/attendance";

const attendance = useAttendanceStore();

const summary = computed(() => attendance.summary);

const cards = computed(() => [
  {
    title: "Total",
    value: summary.value.total,
    icon: "📚",
    bg: "bg-green-50",
    text: "text-green-700",
    border: "border-green-200",
  },
  {
    title: "Hadir",
    value: summary.value.hadir,
    icon: "✅",
    bg: "bg-emerald-50",
    text: "text-emerald-700",
    border: "border-emerald-200",
  },
  {
    title: "Izin",
    value: summary.value.izin,
    icon: "🟡",
    bg: "bg-yellow-50",
    text: "text-yellow-700",
    border: "border-yellow-200",
  },
  {
    title: "Sakit",
    value: summary.value.sakit,
    icon: "🏥",
    bg: "bg-blue-50",
    text: "text-blue-700",
    border: "border-blue-200",
  },
  {
    title: "Alpha",
    value: summary.value.alpha,
    icon: "❌",
    bg: "bg-red-50",
    text: "text-red-700",
    border: "border-red-200",
  },
]);
</script>

<template>
  <section
    v-if="attendance.hasData"
    class="mt-8"
  >
    <div class="mb-5">
      <h2 class="text-2xl font-bold text-gray-800">
        Ringkasan Absensi
      </h2>

      <p class="mt-1 text-gray-500">
        Statistik kehadiran pada periode yang dipilih.
      </p>
    </div>

    <div
      class="grid grid-cols-2 gap-5 lg:grid-cols-5"
    >
      <div
        v-for="card in cards"
        :key="card.title"
        :class="[
          card.bg,
          card.border,
          'rounded-3xl border p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg'
        ]"
      >
        <div class="flex items-center justify-between">
          <span class="text-3xl">
            {{ card.icon }}
          </span>

          <span
            :class="[
              card.text,
              'text-4xl font-extrabold'
            ]"
          >
            {{ card.value }}
          </span>
        </div>

        <div class="mt-6">
          <p
            :class="[
              card.text,
              'text-lg font-semibold'
            ]"
          >
            {{ card.title }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>