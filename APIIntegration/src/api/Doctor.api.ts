import type { DoctorDto, PostDoctorDto } from "../types/Doctor";
import { http } from "./http";

export const GetDoctors = async (): Promise<DoctorDto[]> => {
  const response = await http.get("/Doctors");
  return response.data;
};

export const GetDoctorById = async (id: string): Promise<DoctorDto> => {
  const response = await http.get(`/Doctors/${id}`);
  return response.data;
};

export const CreateDoctor = async (data: PostDoctorDto): Promise<DoctorDto> => {
  const response = await http.post("/Doctors", data);
  return response.data;
};

export const UpdateDoctor = async (
  id: string,
  data: PostDoctorDto
): Promise<DoctorDto> => {
  const response = await http.put(`/Doctors/${id}`, data);
  return response.data;
};

export const DeleteDoctor = async (id: string): Promise<void> => {
  await http.delete(`/Doctors/${id}`);
};
