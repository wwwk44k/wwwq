import { makeAutoObservable } from "mobx";
import { fetchAccounts } from "../http/accountAPI";

export default class AccountStore {
  constructor() {
    this._accounts = [];
    makeAutoObservable(this);
  }

  async loadAccounts(platform) {
    try {
      const data = await fetchAccounts(platform);
      this._accounts = data.rows;
    } catch (e) {
      console.error(e);
    }
  }

  get accounts() {
    return this._accounts;
  }
}