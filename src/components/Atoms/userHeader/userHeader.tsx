import logoSM from '/src/img/logounmsm-sintexto.png';
import { useNavigate } from 'react-router-dom';
import logoutIcon from "../../../img/logout_24dp.svg";
import CountdownTimer from '../CountdownTimer';
import './userHeader.css';
import NotificationsPopover from '../../../app/Dashboard/notifications/Notifications';
import { useAuthStore } from '../../../store/authStore';
import { useUserStore } from '../../../store/userStore';

const UserHeader = ({ onMenuToggle }: { onMenuToggle: () => void }) => {
	const navigate = useNavigate();
	const clearToken = useAuthStore((state) => state.clearToken);
	const setCountdown = useAuthStore((state) => state.setCountdown);
	const clearUser = useUserStore((state) => state.clearUser);

	const handleLogOut = () => {
		clearToken();
		setCountdown(0);
		clearUser();
		navigate('/');
	};

	return (
		<div className="navbar bg-[var(--header-color)] text-white flex flex-wrap justify-between items-center fixed top-0 left-0 right-0 z-10 h-16">
			<div className="flex-none">
				<button className="btn btn-square btn-ghost hover:bg-white/10" onClick={onMenuToggle}>
					<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block w-5 h-5 stroke-current"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
				</button>
				<a className="flex items-center">
					<img src={logoSM} alt="Logo UNMSM" className="h-10 w-12 object-contain" />
				</a>
			</div>

			<div className="flex-none flex items-center gap-2 md:gap-4">
				<NotificationsPopover />
				<CountdownTimer />
				<button
					className="btn btn-square btn-ghost hover:bg-white/10 p-2"
					onClick={handleLogOut}
				>
					<img src={logoutIcon} alt="Cerrar sesión" className="w-6 h-6" />
				</button>
			</div>
		</div>
	);
};

export default UserHeader;