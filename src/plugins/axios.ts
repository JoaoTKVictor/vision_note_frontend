import axios, { AxiosError, type InternalAxiosRequestConfig } from "axios";
import { useAuthStore } from "@/stores";

const BASE_URL = "http://localhost:19003/api";

export const api = axios.create({
  baseURL: BASE_URL,
});

type RetryableConfig = InternalAxiosRequestConfig & { _retry?: boolean };

// Guarda a renovação em andamento para que requisições simultâneas a compartilhem
let refreshPromise: Promise<string> | null = null;

async function refreshAccessToken(): Promise<string> {
  const authStore = useAuthStore();
  const refresh = authStore.getRefreshToken();

  if (!refresh) throw new Error("Sem refresh token");

  // Usa o axios "puro" (e não `api`) para não passar pelos interceptors e evitar loop
  const { data } = await axios.post(`${BASE_URL}/token/refresh/`, { refresh });

  // Se ROTATE_REFRESH_TOKENS estiver ativo no SimpleJWT, data.refresh também vem na resposta
  authStore.setTokens(data.access, data.refresh ?? refresh);

  return data.access;
}

api.interceptors.request.use(
  (config) => {
    const authStore = useAuthStore();
    const token = authStore.getAccessToken();

    if (token) {
      config.headers.set("Authorization", `Bearer ${token}`);
    }

    return config;
  },
  (error) => Promise.reject(error),
);

api.interceptors.response.use(
  (response) => response,

  async (error: AxiosError) => {
    const original = error.config as RetryableConfig | undefined;

    const isAuthRoute =
      original?.url?.includes("/token/") || original?.url?.includes("/auth/register/");

    // Só tenta renovar em 401, uma única vez por requisição, e fora das rotas de auth
    if (error.response?.status !== 401 || !original || original._retry || isAuthRoute) {
      return Promise.reject(error);
    }

    original._retry = true;

    try {
      refreshPromise ??= refreshAccessToken().finally(() => {
        refreshPromise = null;
      });

      const newAccess = await refreshPromise;
      original.headers.set("Authorization", `Bearer ${newAccess}`);

      return api(original);
    } catch (refreshError) {
      // Refresh inválido ou expirado: encerra a sessão
      useAuthStore().logout();
      return Promise.reject(refreshError);
    }
  },
);