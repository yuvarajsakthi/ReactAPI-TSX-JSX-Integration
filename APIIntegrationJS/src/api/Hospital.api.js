import { http } from "./http";

const url = import.meta.env.VITE_BASE_URL;

export async function GetHospitals() {
  const { data } = await http.get(`${url}/Hospitals`);
  return data;
}

export async function GetHospital(id) {
  const { data } = await http.get(`${url}/Hospitals/${id}`);
  return data;
}
