import api from "./api";
import type { AxiosResponse } from "axios";

export interface AttendanceItem {
  tanggal: string;
  jam_ke: number;
  status: "hadir" | "izin" | "sakit" | "alpha";
  jam_hadir: string | null;
  keterangan: string | null;
}

export interface AttendanceSummary {
  total: number;
  hadir: number;
  izin: number;
  sakit: number;
  alpha: number;
}

export interface AttendanceResponse {
  nim: string;
  name: string;
  kelas: {
    id: number;
    nama_kelas: string;
  } | null;
  semester: {
    id: number;
    nama_semester: string;
  } | null;
  periode: {
    start_date: string;
    end_date: string;
  };
  summary: AttendanceSummary;
  attendances: AttendanceItem[];
}

export interface AttendanceRequest {
  nim: string;
  start_date: string;
  end_date: string;
}

class AttendanceService {
  /**
   * Ambil rekap absensi publik berdasarkan NIM.
   */
  async getRecap(
    params: AttendanceRequest
  ): Promise<AttendanceResponse> {
    const response: AxiosResponse<AttendanceResponse> =
      await api.get("/attendance/public/recap", {
        params,
      });

    return response.data;
  }
}

export default new AttendanceService();