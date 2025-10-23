import type { DoctorDto } from "./Doctor";
import type { GetPatients } from "./Patient";

export type HospitalDto = {
  hospitalId: string;
  name: string;
};

export type GetHospitalsDto = {
  hospitalId: string;
  name: string;
  doctors: DoctorDto[];
  patients: GetPatients[];
};
