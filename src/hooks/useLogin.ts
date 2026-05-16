import { FormEvent, useEffect, useState, ClipboardEvent } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useUserStore } from "../store/userStore";
import { useAuthStore } from "../store/authStore";
import { decodeToken, getTokenExpiration } from "../utils/decodeToken";
import { login } from "../services/loginService";

export const useLogin = () => {
    const [userInput, setUserInput] = useState('');
    const [password, setPassword] = useState('');
    const [rememberMe, setRememberMe] = useState(false);
    const navigate = useNavigate();
    const setUser = useUserStore((state) => state.setUser);
    const setToken = useAuthStore((state) => state.setToken);
    const clearToken = useAuthStore((state) => state.clearToken);
    const startCountdown = useAuthStore((state) => state.startCountdown);

    useEffect(() => {
        const storedUsername = localStorage.getItem('rememberedUsername');
        if (storedUsername) {
            setUserInput(storedUsername);
            setRememberMe(true);
        }
    }, []);

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const payload = {
            nombreUsuario: userInput,
            contraseña: password,
        };

        const response = await login(payload);

        if (!response.success) {
            if (response.status === 500) {
                toast.error("Error en el servidor. Intente más tarde.");
            } else if (response.status === 401) {
                toast.error("Credenciales incorrectas. Verifica tu usuario o contraseña.")
            } else {
                toast.error(response.message);
            }
            console.error("Error: ", response.message);
            return
        }

        setToken(response.token);
        const user = decodeToken(response.token);
        setUser(user);

        const exp = getTokenExpiration(response.token);
        const now = Math.floor(Date.now() / 1000);
        const countdownTime = exp - now;
        if (countdownTime > 0) {
            startCountdown(countdownTime);
        } else {
            clearToken();
            setUser(null);
        }

        if (rememberMe) {
            localStorage.setItem('rememberedUsername', userInput);
        } else {
            localStorage.removeItem('rememberedUsername');
        }
        navigate('/dashboard/publicaciones');
    };

    const disableCopyPaste = (e: ClipboardEvent<HTMLInputElement>) => {
        e.preventDefault();
    };

    return {
        userInput,
        password,
        rememberMe,
        setUserInput,
        setPassword,
        setRememberMe,
        disableCopyPaste,
        handleSubmit,
    };
}