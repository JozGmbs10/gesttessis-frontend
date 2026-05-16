import { useLocation, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import iconRegistrar from '../../../img/icon-register.svg';
import iconIdea from '../../../img/icon-idea.svg';
import iconDocument from '../../../img/icon-tesis.svg';
import iconPublicacion from '../../../img/icon-publicacion.svg';
import iconGroup from '../../../img/icon-group.svg';
import iconRanking from '../../../img/icon-ranking.svg';
import iconPublicaciones from '../../../img/icon-newspaper.svg';
import iconUser from '../../../img/icon-user.svg';
import iconUsers from '../../../img/icon-users.svg';
import iconCategory from '../../../img/icon-category.svg';
import iconBook from '../../../img/icon-book.svg';
import iconChat from '../../../img/iconChat.svg';
import iconArrowDown from '../../../img/arrow-down-icon.svg';
import './userMenu.css';

// Interfaz para los items del menú
interface MenuItem {
	label: string;
	icon?: string;
	route?: string;
	children?: MenuItem[];
	profileImage?: string | null;
}

const UserMenu = ({
	userType,
	role,
	name,
	profileImage,
	onMenuClick,
	isExpanded,
	onClose,
}: {
	userType: number;
	role: string;
	name: string;
	profileImage?: string | null;
	onMenuClick: (label: string) => void;
	isExpanded: boolean;
	onClose: () => void;
}) => {
	const navigate = useNavigate();
	const location = useLocation();
	const [expandedMenu, setExpandedMenu] = useState<string | null>(null);
	const [imageError, setImageError] = useState<boolean>(false);

	// Función para expandir o contraer items que tengan subitems
	const toggleMenu = (label: string) => {
		if (expandedMenu === label) {
			setExpandedMenu(null);
		  } else {
			setExpandedMenu(label);
		  }
	};

	// Función para determinar si la ruta actual coincide con el item (o alguno de sus subitems)
	const isActiveRoute = (item: MenuItem): boolean => {
		if (item.route && location.pathname === item.route) {
			return true;
		}
		if (item.children) {
			return item.children.some(
				(child) => child.route && location.pathname === child.route
			);
		}
		return false;
	};

	let menuOptions: MenuItem[] = [];

	if (userType === 0) {
		if (role === 'Profesor') {
			menuOptions = [
				{ label: 'Publicaciones', icon: iconPublicaciones, route: '/dashboard/publicaciones' },
				{ label: 'Ranking', icon: iconRanking, route: '/dashboard/rank' },
				{ label: 'Registrar Tesis', icon: iconRegistrar, route: '/dashboard/registrotesis' },
				{
					label: 'Idea',
					icon: iconIdea,
					children: [
						{
							label: 'Registrar',
							route: '/dashboard/registrar-idea',
						},
						{
							label: 'Ver Pendientes',
							route: '/dashboard/ideas-pendientes',
						},
					],
				},
				{
					label: 'Asignatura',
					icon: iconBook,
					children: [
						{
							label: 'Registrar',
							route: '/dashboard/registrar-asignatura',
						},
						{
							label: 'Ver Todas',
							route: '/dashboard/asignaturas',
						},
					],
				},
				{ label: 'Categorías', icon: iconCategory, route: '/dashboard/categorias' },
				{ label: 'Grupos', icon: iconGroup, route: '/dashboard/grupos' },
				{ label: 'Usuarios', icon: iconUsers, route: '/dashboard/usuariosAdmin' },
				{ label: 'Chat', icon: iconChat },
				{ label: 'Ver Perfil', icon: iconUser, route: '/dashboard/perfil' },
			];
		} else if (role === 'Alumno') {
			menuOptions = [
				{ label: 'Publicaciones', icon: iconPublicaciones, route: '/dashboard/publicaciones' },
				{ label: 'Grupos', icon: iconGroup, route: '/dashboard/grupos' },
				{ label: 'Seguimiento de Idea', icon: iconDocument, route: '/dashboard/seguimiento-idea' },
				{ label: 'Ver Perfil', icon: iconUser, route: '/dashboard/perfil' },
			];
		} else if (role === 'AgenteExterno') {
			menuOptions = [
				{ label: 'Publicaciones', icon: iconPublicaciones, route: '/dashboard/publicaciones' },
				{ label: 'Ver Negociaciones', icon: iconPublicacion, route: '/dashboard/negociaciones-externo' },
				{ label: 'Ver Perfil', icon: iconUser, route: '/dashboard/perfil' },
			];
		} else if (role === 'Intermediario') {
			menuOptions = [
				{ label: 'Ver Negociaciones', icon: iconPublicacion, route: '/dashboard/negociaciones-intermediario' },
				{ label: 'Negociaciones en espera', icon: iconPublicacion, route: '/dashboard/negociacionesEnEspera' },
				{ label: 'Mis Negociaciones', icon: iconPublicacion, route: '/dashboard/misNegociaciones' },
				{ label: 'Ver Perfil', icon: iconUser, route: '/dashboard/perfil' },
			];
		} else if (role === 'Administrador' || role === 'System') {
			menuOptions = [
				{ label: 'Publicaciones', icon: iconPublicaciones, route: '/dashboard/publicaciones' },
				{ label: 'Ranking', icon: iconRanking, route: '/dashboard/rank' },
				{ label: 'Registrar Tesis', icon: iconRegistrar, route: '/dashboard/registrotesis' },
				{
					label: 'Idea',
					icon: iconIdea,
					children: [
						{
							label: 'Registrar',
							route: '/dashboard/registrar-idea',
						},
						{
							label: 'Ver Pendientes',
							route: '/dashboard/ideas-pendientes',
						},
					],
				},
				{ label: 'Usuarios', icon: iconPublicacion, route: '/dashboard/usuariosAdmin' },
				{
					label: 'Asignatura',
					icon: iconBook,
					children: [
						{
							label: 'Registrar',
							route: '/dashboard/registrar-asignatura',
						},
						{
							label: 'Ver Todas',
							route: '/dashboard/asignaturas',
						},
					],
				},
				{ label: 'Categorías', icon: iconCategory, route: '/dashboard/categorias' },
				{ label: 'Grupos', icon: iconGroup, route: '/dashboard/grupos' },
				{ label: 'Chat', icon: iconChat },
				{ label: 'Ver Perfil', icon: iconUser, route: '/dashboard/perfil' },
			];
		}
	}


	// Función para manejar el clic en un item del menú
	const handleClick = (item: MenuItem) => {
		if (item.children) {
			toggleMenu(item.label);
		} else if (item.route) {
			navigate(item.route);
		} else {
			onMenuClick(item.label);
		}
		if (window.innerWidth < 1024 && !item.children) onClose();
	};

	// Manejar errores de carga de imagen
	const handleImageError = () => {
		setImageError(true);
	};

	return (
		<>
			{isExpanded && (
				<div
					className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 md:hidden"
					onClick={onClose}
				/>
			)}

			<div
				className={`
						fixed md:relative top-0 h-[calc(100vh-4rem)]
						w-full max-w-[320px] md:w-64
						bg-gray-900/90 backdrop-blur-md text-white
						z-50 md:z-30
						transition-transform duration-300 ease-in-out
						${isExpanded ? 'translate-x-0' : '-translate-x-full'}
						`}
			>
				<div className="h-full flex flex-col">
					<div className="flex-1 overflow-y-auto custom-scrollbar">
						<div className="p-4 space-y-1">
							{menuOptions.map((option) => (
								<div key={option.label}>
									<button
										onClick={() => handleClick(option)}
										className={`
												w-full flex items-center px-4 py-3 rounded-lg
												text-[15px] font-medium text-center
												transition-all duration-200
												${isActiveRoute(option)
												? 'bg-white/20 text-white'
												: 'bg-transparent text-gray-300 hover:bg-white/10 active:bg-white/20'}
                    							`}
									>
										<div className="w-6 h-6 mr-3 flex-shrink-0">
											<svg
												xmlns="http://www.w3.org/2000/svg"
												className={`w-full h-full ${isActiveRoute(option) ? 'text-white' : 'text-gray-300'
													}`}
												fill="none"
												viewBox="0 0 24 24"
												stroke="currentColor"
											>
												<image
													xlinkHref={option.icon}
													className="w-full h-full filter-white"
												/>
											</svg>
										</div>
										<span className="truncate">{option.label}</span>
										{option.children && (
											<div className='ml-auto w-6 h-6 flex-shrink-0'>
												<svg
													xmlns="http://www.w3.org/2000/svg"
													className={`w-full h-full ${isActiveRoute(option) ? 'text-white' : 'text-gray-300'
														} transition-transform duration-200 ${expandedMenu?.includes(option.label) ? 'rotate-180' : ''
														}`}
													fill="none"
													viewBox="0 0 24 24"
													stroke="currentColor"
												>
													<image
														xlinkHref={iconArrowDown}
														className="w-full h-full filter-white"
													/>
												</svg>
											</div>
										)}
									</button>
									{option.children && expandedMenu?.includes(option.label) && (
										<div className="ml-7 my-1 pl-2 border-l-2 space-y-1">
											{option.children.map((child) => (
												<button
													key={child.label}
													onClick={() => handleClick(child)}
													className={`w-full flex items-center px-4 py-3 rounded-lg
																text-[15px] font-medium text-center
																transition-all duration-200
																${isActiveRoute(child)
															? 'bg-white/20 text-white'
															: 'bg-transparent text-gray-300 hover:bg-white/10 active:bg-white/20'}
                          									`}
												>
													<span className="truncate">{child.label}</span>
												</button>
											))}
										</div>
									)}
								</div>
							))}
						</div>
					</div>

					<div className="p-4 border-t border-white/10">
						<div className="flex items-center justify-center space-x-3">
							<div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center overflow-hidden">
								{!imageError && profileImage ? (
									<img
										src={profileImage}
										alt={name}
										className="w-full h-full object-cover"
										onError={handleImageError}
									/>
								) : (
									<span className="text-lg font-semibold">
										{name[0].toUpperCase()}
									</span>
								)}
							</div>
							<div className="flex-1 min-w-0">
								<p className="text-sm font-medium truncate text-center">
									{name.toUpperCase()} ({role})
								</p>
								<p className="text-xs text-gray-400 text-center">En línea</p>
							</div>
						</div>
					</div>
				</div>
			</div>
		</>
	);
};

export default UserMenu;