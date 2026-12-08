import { defineStore } from "pinia";
import { reactive } from "vue";
import { useNotesStore } from "@/stores";
import AuthService from "@/services/auth";

export const useAuthStore = defineStore("auth", () => {
    const state = reactive({
        modalSignUp: false,
        modalLogin: false,
        isLoggedIn: false,
    });

    const user = reactive({
        name: null as string | null,
        email: null as string | null,
    });

    const token = reactive({
        access: null as string | null,
        refresh: null as string | null
    });

    const notesStore = useNotesStore();

    async function signUp(payload: {
        name: string,
        email: string,
        password: string,
    }): Promise<void> {
        try {
            console.log("SignUp chamado!", payload);
            const data = await AuthService.signUp(payload);

            console.log("SignUp data:", data);

            if (data && data.tokens && data.tokens.access && data.tokens.refresh) {
                setTokens(data.tokens.access, data.tokens.refresh);
            }

            state.modalSignUp = false;
            state.isLoggedIn = true;
        } catch(e) {
            console.error(`Error in register user: ${e}`);
        }
    }

    async function login(payload: {email: string, password: string}): Promise<void> {
        try {
            const data = await AuthService.login(payload);

            if (data && data.access && data.refresh) {
                setTokens(data.access, data.refresh);
                await getUserProfile();
            }
            await notesStore.findAllNotes();
            state.modalLogin = false;
            state.isLoggedIn = true;
        }
        catch(e) {
            console.error(`Error in login user: ${e}`);
        }
    }

    async function refreshToken(): Promise<void> {
        try {
            const refresh = localStorage.getItem("refresh_token");
            if (!refresh) throw new Error("No refresh token available");

            const data = await AuthService.refreshToken(refresh);
            if (data && data.access) {
                token.access = data.access;
                token.refresh = data.refresh;
                if (token.access) {
                    localStorage.setItem("access_token", token.access);
                }
            }
        } catch (e) {
            console.error(`Error refreshing token: ${e}`);
        }
    }

    async function verifyLogin(): Promise<void> {
        const access = localStorage.getItem("access_token");
        const refresh = localStorage.getItem("refresh_token");

        if (access && refresh) {
            token.access = access;
            token.refresh = refresh;
            await getUserProfile();
            state.isLoggedIn = true;
        }
    }

    function setTokens(access: string, refresh: string): void {
        token.access = access;
        token.refresh = refresh;

        localStorage.setItem("access_token", access);
        localStorage.setItem("refresh_token", refresh);
    };

    function logout(): void {
        token.access = null;
        token.refresh = null;
        state.isLoggedIn = false;

        localStorage.removeItem("access_token");
        localStorage.removeItem("refresh_token");
    }

    async function getUserProfile(): Promise<void> {
        try {
            const data = await AuthService.getUserProfile();

            console.log("User profile data:", data);
            if (data) {
                user.name = data[0].name;
                user.email = data[0].email;
            }
        } catch (e) {
            console.error(`Error fetching user profile: ${e}`);
        }
    }

    function getAccessToken(): string | null {
        return token.access;
    }

    function getRefreshToken(): string | null {
        return token.refresh;
    }

    return {
        state,
        user,
        token,
        signUp,
        login,
        refreshToken,
        verifyLogin,
        getAccessToken,
        getRefreshToken,
        setTokens,
        logout,
        getUserProfile,
    }
});