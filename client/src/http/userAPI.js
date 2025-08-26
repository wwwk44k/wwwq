import { $authHost } from "./index";

export const attachEmail = async (email) => {
  const { data } = await $authHost.post('/user/email', { email });
  return data;
};

export const getMe = async () => {
  const { data } = await $authHost.get('/user/me');
  return data;
};

export const check = async () => {
  const { data } = await $authHost.get('/user/me');
  return data;
};