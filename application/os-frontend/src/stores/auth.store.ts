import { defineStore } from "pinia";

type AuthState = {
  token: string | null;
};

export const useAuthStore = defineStore("auth", {
  state: (): AuthState => ({
    token: localStorage.getItem("accessToken"),
  }),
  actions: {
    setToken(token: string) {
      this.token = token;
      localStorage.setItem("accessToken", token);
    },
    logout() {
      this.token = null;
      localStorage.removeItem("accessToken");
    },
  },
  getters: {
    isAuthenticated: (s) => !!s.token,
  },
});
