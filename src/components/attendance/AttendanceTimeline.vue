<script setup lang="ts">
import { computed } from "vue";
import { useAttendanceStore } from "@/stores/attendance";

const attendance = useAttendanceStore();

const items = computed(() => attendance.attendances);

const statusClass = (status: string) => {
  switch (status) {
    case "hadir":
      return "bg-emerald-100 text-emerald-700";

    case "izin":
      return "bg-yellow-100 text-yellow-700";

    case "sakit":
      return "bg-blue-100 text-blue-700";

    case "alpha":
      return "bg-red-100 text-red-700";

    default:
      return "bg-gray-100 text-gray-700";
  }
};

const statusLabel = (status: string) => {
  switch (status) {
    case "hadir":
      return "Hadir";

    case "izin":
      return "Izin";

    case "sakit":
      return "Sakit";

    case "alpha":
      return "Alpha";

    default:
      return status;
  }
};

const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};
</script>

<template>
  <section
    v-if="attendance.hasData"
    class="mt-8"
  >
    <div class="mb-6">
      <h2 class="text-2xl font-bold text-gray-800">
        Riwayat Absensi
      </h2>

      <p class="mt-1 text-gray-500">
        Daftar absensi sesuai periode yang dipilih.
      </p>
    </div>

    <div
      v-if="items.length"
      class="space-y-5"
    >
      <div
        v-for="item in items"
        :key="`${item.tanggal}-${item.jam_ke}`"
        class="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
      >
        <div
          class="flex flex-col gap-5 md:flex-row md:items-center md:justify-between"
        >
          <!-- Kiri -->
          <div>
            <h3 class="text-lg font-bold text-gray-800">
              {{ formatDate(item.tanggal) }}
            </h3>

            <p class="mt-1 text-gray-500">
              Jam ke-{{ item.jam_ke }}
            </p>
          </div>

          <!-- Tengah -->
          <div>
            <span
              class="rounded-full px-4 py-2 text-sm font-semibold"
              :class="statusClass(item.status)"
            >
              {{ statusLabel(item.status) }}
            </span>
          </div>

          <!-- Kanan -->
          <div class="text-right">
            <div
              v-if="item.jam_hadir"
              class="text-sm text-gray-600"
            >
              <span class="font-semibold">Jam Hadir</span>

              <div class="mt-1 text-lg font-bold text-green-600">
                {{ item.jam_hadir }}
              </div>
            </div>

            <div
              v-else
              class="text-sm text-gray-400"
            >
              —
            </div>
          </div>
        </div>

        <div
          v-if="item.keterangan"
          class="mt-5 rounded-xl bg-gray-50 p-4 text-sm text-gray-700"
        >
          {{ item.keterangan }}
        </div>
      </div>
    </div>

    <div
      v-else
      class="rounded-3xl border border-dashed border-green-200 bg-green-50 p-10 text-center"
    >
      <div class="text-6xl">
        📋
      </div>

      <h3 class="mt-4 text-xl font-semibold text-green-700">
        Belum Ada Data Absensi
      </h3>

      <p class="mt-2 text-green-600">
        Tidak ditemukan riwayat absensi pada periode yang dipilih.
      </p>
    </div>
  </section>
</template>