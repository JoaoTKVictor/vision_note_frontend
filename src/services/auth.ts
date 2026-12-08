import { api } from "@/plugins/axios";

class AuthService {
    async signUp(payload: { name: string; email: string; password: string }) {
        const { data } = await api.post("/auth/register/", payload);
        return data;
    }

    async login(payload: { email: string; password: string }) {
        const { data } = await api.post("/token/", payload);
        return data;
    }

    async refreshToken(refreshToken: string) {
        const { data } = await api.post("/token/refresh/", { refresh: refreshToken });
        return data;
    }

    async getUserProfile() {
        const { data } = await api.get("/usuario/usuarios/");
        return data;
    }
}

export default new AuthService();