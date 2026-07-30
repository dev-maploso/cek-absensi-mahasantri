import { defineStore } from "pinia";
import AttendanceService, {
  type AttendanceRequest,
  type AttendanceResponse,
} from "@/services/attendance.service";

interface AttendanceState {
  loading: boolean;
  error: string | null;
  data: AttendanceResponse | null;
}

export const useAttendanceStore = defineStore("attendance", {
  state: (): AttendanceState => ({
    loading: false,
    error: null,
    data: null,
  }),

  getters: {
    hasData: (state) => state.data !== null,

    santri: (state) =>
      state.data
        ? {
            nim: state.data.nim,
            name: state.data.name,
            kelas: state.data.kelas,
            semester: state.data.semester,
          }
        : null,

    summary: (state) =>
      state.data?.summary ?? {
        total: 0,
        hadir: 0,
        izin: 0,
        sakit: 0,
        alpha: 0,
      },

    attendances: (state) => state.data?.attendances ?? [],
  },

  actions: {
    async fetchRecap(payload: AttendanceRequest) {
      this.loading = true;
      this.error = null;

      try {
        const response = await AttendanceService.getRecap(payload);

        this.data = response;

        return response;
      } catch (error: any) {
        this.data = null;

        this.error =
          error?.response?.data?.message ??
          error?.message ??
          "Terjadi kesalahan.";

        throw error;
      } finally {
        this.loading = false;
      }
    },

    clear() {
      this.data = null;
      this.error = null;
      this.loading = false;
    },
  },
});