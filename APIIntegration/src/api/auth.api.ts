import { http } from "./http";

type LoginRequest = {
  username: string;
  password: string;
};
// type Role = {
//   roleName: string;
// };
type LoginResponse = {
  token: string;
  role: {
    roleName: string;
  };
};

export async function getToken(request: LoginRequest): Promise<LoginResponse> {
  const { data } = await http.post<LoginResponse>("/Token/login", request);
  console.log(data);
  console.log(data.token);
  console.log(data.role);

  console.log(data.role.roleName);
  return data;
}
