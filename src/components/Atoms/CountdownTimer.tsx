import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../../store/authStore";

const CountdownTimer = () => {
    const navigate = useNavigate();
    const countdown = useAuthStore((state) => state.countdown);
    const clearToken = useAuthStore((state) => state.clearToken);

    useEffect(() => {
        if (countdown <= 0) {
            clearToken();
            navigate("/");
        }
    }, [countdown, clearToken, navigate]);

    const formatTime = (seconds: number) => {
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        const secs = seconds % 60;
        return { hours, minutes, secs };
    };

    const { hours, minutes, secs } = formatTime(countdown);

    return (
        <span className="countdown font-mono text-lg md:text-2xl select-none">
            <span style={{ "--value": hours } as React.CSSProperties}></span>:
            <span style={{ "--value": minutes } as React.CSSProperties}></span>:
            <span style={{ "--value": secs } as React.CSSProperties}></span>
        </span>
    );
};

export default CountdownTimer;