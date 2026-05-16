import { useEffect } from 'react';
import { useAuthStore } from '../store/authStore';
import { useUserStore } from '../store/userStore';
import { decodeToken, getTokenExpiration } from '../utils/decodeToken';

export const useInitializeAuth = () => {
    const setToken = useAuthStore((state) => state.setToken);
    const clearToken = useAuthStore((state) => state.clearToken);
    const setUser = useUserStore((state) => state.setUser);

    useEffect(() => {
        const token = sessionStorage.getItem('token');
        if (token) {
            try {
                const user = decodeToken(token);
                setUser(user);
                setToken(token);
                // Calcula el tiempo restante basado en el exp del token
                const exp = getTokenExpiration(token); // Tiempo de expiración en segundos (timestamp UNIX)
                const now = Math.floor(Date.now() / 1000);
                const countdownTime = exp - now;
                if (countdownTime > 0) {
                    useAuthStore.getState().startCountdown(countdownTime);
                } else {
                    clearToken();
                    setUser(null);
                }
            } catch (error) {
                console.error('Error decoding token:', error);
                clearToken();
                setUser(null);
            }
        }
    }, [setToken, setUser, clearToken]);
};
