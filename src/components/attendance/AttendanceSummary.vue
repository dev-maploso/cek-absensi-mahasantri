<script setup lang="ts">
import { computed } from "vue";
import { useAttendanceStore } from "@/stores/attendance";

const attendance = useAttendanceStore();

const santri = computed(() => attendance.santri);

const periode = computed(() => {
  if (!attendance.data) return "";

  return `${attendance.data.periode.start_date} s/d ${attendance.data.periode.end_date}`;
});
</script>

<template>
  <section
    v-if="attendance.hasData && santri"
    class="mt-8 overflow-hidden rounded-3xl border border-green-100 bg-white shadow-lg"
  >
    <!-- Header -->
    <div
      class="bg-gradient-to-r from-green-600 to-emerald-500 px-8 py-6 text-white"
    >
      <h2 class="text-2xl font-bold">
        Informasi Mahasantri
      </h2>

      <p class="mt-1 text-green-100">
        Rekap absensi berdasarkan periode yang dipilih.
      </p>
    </div>

    <!-- Content -->
    <div class="grid gap-6 p-8 md:grid-cols-2">

      <div>
        <p class="text-sm text-gray-500">
          Nama Mahasantri
        </p>

        <h3 class="mt-1 text-xl font-bold text-gray-800">
          {{ santri.name }}
        </h3>
      </div>

      <div>
        <p class="text-sm text-gray-500">
          NIM
        </p>

        <h3 class="mt-1 text-xl font-semibold text-gray-800">
          {{ santri.nim }}
        </h3>
      </div>

      <div>
        <p class="text-sm text-gray-500">
          Kelas
        </p>

        <h3 class="mt-1 text-lg font-semibold text-gray-800">
          {{ santri.kelas?.nama_kelas ?? "-" }}
        </h3>
      </div>

      <div>
        <p class="text-sm text-gray-500">
          Semester
        </p>

        <h3 class="mt-1 text-lg font-semibold text-gray-800">
          {{ santri.semester?.nama_semester ?? "-" }}
        </h3>
      </div>

      <div class="md:col-span-2">
        <p class="text-sm text-gray-500">
          Periode Rekap
        </p>

        <div
          class="mt-2 inline-flex rounded-full bg-green-50 px-4 py-2 text-sm font-medium text-green-700"
        >
          {{ periode }}
        </div>
      </div>

    </div>
  </section>
</template>