import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

interface AuthState {
    token: string | null;
    countdown: number;
    setToken: (token: string) => void;
    clearToken: () => void;
    setCountdown: (time: number) => void;
    startCountdown: (duration: number) => void;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set, get) => ({
            token: null,
            countdown: 0,
            setToken: (token: string) => {
                sessionStorage.setItem('token', token);
                set({ token });
            },
            clearToken: () => {
                sessionStorage.removeItem('token');
                set({ token: null });
            },
            setCountdown: (time: number) => set({ countdown: time }),
            startCountdown: (duration: number) => {
                // Establece la cuenta regresiva
                set({ countdown: duration });
                const interval = setInterval(() => {
                    const current = get().countdown;
                    if (current <= 1) {
                        clearInterval(interval);
                        set({ countdown: 0 });
                        get().clearToken();
                    } else {
                        set({ countdown: current - 1 });
                    }
                }, 1000);
            },
        }),
        {
            name: 'auth-storage',
            storage: createJSONStorage(() => sessionStorage),
            onRehydrateStorage: () => (state) => {
                if (state && state.countdown > 0) {
                    state.startCountdown(state.countdown);
                }
            },
        }
    )
);