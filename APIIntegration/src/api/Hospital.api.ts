import type { HospitalDto } from "../types/Hospital";
import { http } from "./http";

const url = import.meta.env.VITE_BASE_URL;

export async function GetHospitals(): Promise<HospitalDto> {
  const { data } = await http.get(`${url}/Hospitals`);
  return data;
}

export async function GetHospital(id: string): Promise<HospitalDto> {
  const { data } = await http.get(`${url}/Hospitals/${id}`);
  return data;
}
