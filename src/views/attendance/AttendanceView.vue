<script setup lang="ts">
import AttendanceForm from "@/components/attendance/AttendanceForm.vue";
import AttendanceSummary from "@/components/attendance/AttendanceSummary.vue";
import AttendanceStatistics from "@/components/attendance/AttendanceStatistics.vue";
import AttendanceTimeline from "@/components/attendance/AttendanceTimeline.vue";
</script>

<template>
  <main
    class="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 py-10"
  >
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">

      <!-- Header -->
      <div class="mb-10 text-center">
        <h1 class="text-4xl font-bold text-gray-800">
          Rekap Absensi Mahasantri
        </h1>

        <p class="mt-3 text-lg text-gray-500">
          Cek riwayat absensi berdasarkan NIM dan periode tanggal.
        </p>
      </div>

      <!-- Form -->
      <AttendanceForm />

      <!-- Hasil -->
      <AttendanceSummary />

      <AttendanceStatistics />

      <AttendanceTimeline />

    </div>
  </main>
</template>