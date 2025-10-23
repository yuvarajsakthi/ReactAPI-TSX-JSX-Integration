import { http } from "./http";


export const getToken = async (request) => {
  const { data } = await http.post("/Token/login", request);
  console.log(data);
  console.log(data.token);
  console.log(data.role);

  console.log(data.role.roleName);
  return data;
}
