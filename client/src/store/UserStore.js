import { makeAutoObservable } from "mobx";
import { check } from "../http/userAPI";

export default class UserStore {
    constructor() {
        this._isAuth = false;
        this._user = {};
        makeAutoObservable(this);
    }

    async checkAuth() {
        try {
            const userData = await check();
            this.setUser(userData);
            this.setIsAuth(!!userData.email);
        } catch (e) {
            console.log("Пользователь не авторизован или сессия новая");
            this.setIsAuth(false);
            this.setUser({});
        }
    }

    setIsAuth(bool) {
        this._isAuth = bool;
    }
    setUser(user) {
        this._user = user;
    }

    get isAuth() {
        return this._isAuth;
    }
    get user() {
        return this._user;
    }
}