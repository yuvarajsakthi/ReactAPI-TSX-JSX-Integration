export type DoctorDto = {
  doctorId: string;
  name: string;
  specialization: string;
  hospitalId: string;
};

export type GetDoctorsDto = {
  doctorId: string;
  name: string;
  specialization: string;
  hospitalId: string;
  hospital: string;
  patients: string[];
};

export type PostDoctorDto = {
  name: string;
  specialization: string;
  hospitalId: string;
};
