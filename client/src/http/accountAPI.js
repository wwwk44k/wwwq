import { $authHost, $host } from "./index";

export const fetchAccounts = async (platform) => {
  const { data } = await $host.get('/account', { params: { platform } });
  return data;
};

export const addToCart = async (accountId) => {
  const { data } = await $authHost.post(`/account/${accountId}/add-to-cart`);
  return data;
};

export const buyAccount = async (id) => {
  const { data } = await $authHost.post(`/account/${id}/buy`);
  return data;
};

export const createAccount = async (accountData) => {
  const { data } = await $authHost.post('/account', accountData);
  return data;
};
export const purchaseAccount = async (accountId) => {
  const { data } = await $authHost.post(`/account/${accountId}/buy`);
  return data;
};