<script setup lang="ts">
import { ref } from "vue";
import { useAttendanceStore } from "@/stores/attendance";

const attendance = useAttendanceStore();

const today = new Date().toISOString().split("T")[0];

const firstDay = new Date();
firstDay.setDate(1);

const form = ref({
  nim: "",
  start_date: firstDay.toISOString().split("T")[0],
  end_date: today,
});

async function submit() {
  if (!form.value.nim.trim()) return;

  await attendance.fetchRecap({
    nim: form.value.nim.trim(),
    start_date: form.value.start_date,
    end_date: form.value.end_date,
  });
}
</script>

<template>
  <div
    class="mx-auto max-w-4xl rounded-3xl border border-green-100 bg-white shadow-xl overflow-hidden"
  >
    <!-- Header -->
    <div
      class="bg-gradient-to-r from-green-600 via-green-500 to-emerald-500 px-8 py-8 text-white"
    >
      <h1 class="text-3xl font-bold">
        Rekap Absensi Mahasantri
      </h1>

      <p class="mt-2 text-green-100">
        Masukkan NIM dan pilih rentang tanggal untuk melihat rekap absensi.
      </p>
    </div>

    <!-- Form -->
    <form
      class="grid gap-6 p-8 md:grid-cols-2"
      @submit.prevent="submit"
    >
      <!-- NIM -->
      <div class="md:col-span-2">
        <label class="mb-2 block text-sm font-semibold text-gray-700">
          NIM
        </label>

        <input
          v-model="form.nim"
          type="text"
          placeholder="Contoh : 142606104326"
          class="w-full rounded-xl border border-gray-300 px-4 py-3 transition focus:border-green-500 focus:outline-none focus:ring-4 focus:ring-green-100"
        />
      </div>

      <!-- Start -->
      <div>
        <label class="mb-2 block text-sm font-semibold text-gray-700">
          Tanggal Mulai
        </label>

        <input
          v-model="form.start_date"
          type="date"
          class="w-full rounded-xl border border-gray-300 px-4 py-3 transition focus:border-green-500 focus:outline-none focus:ring-4 focus:ring-green-100"
        />
      </div>

      <!-- End -->
      <div>
        <label class="mb-2 block text-sm font-semibold text-gray-700">
          Tanggal Selesai
        </label>

        <input
          v-model="form.end_date"
          type="date"
          class="w-full rounded-xl border border-gray-300 px-4 py-3 transition focus:border-green-500 focus:outline-none focus:ring-4 focus:ring-green-100"
        />
      </div>

      <!-- Error -->
      <div
        v-if="attendance.error"
        class="md:col-span-2 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700"
      >
        {{ attendance.error }}
      </div>

      <!-- Button -->
      <div class="md:col-span-2">
        <button
          type="submit"
          :disabled="attendance.loading"
          class="flex w-full items-center justify-center rounded-xl bg-green-600 px-6 py-4 text-lg font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <svg
            v-if="attendance.loading"
            class="mr-3 h-5 w-5 animate-spin"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              class="opacity-20"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              stroke-width="4"
            />

            <path
              class="opacity-90"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v4l3-3-3-3v4A10 10 0 002 12h2z"
            />
          </svg>

          {{ attendance.loading ? "Memuat Rekap..." : "Lihat Rekap Absensi" }}
        </button>
      </div>
    </form>
  </div>
</template>