import { Mail, Phone, Shield } from "lucide-react";
import { useEffect, useState } from "react";
import { decodeToken, User } from "../../../utils/decodeToken";


const PerfilUsuario: React.FC = () => {
    const [loading, setLoading] = useState<boolean>(true);
    const [usuario, setUsuario] = useState<User | null>(null);
    const [profileImageUrl, setProfileImageUrl] = useState<string | null>(null);
    const [imageError, setImageError] = useState<boolean>(false);

    useEffect(() => {
        const fetchUserData = () => {
            try {
                const token = sessionStorage.getItem("token");
                
                if (!token) {
                    console.log("No se encontró token en sessionStorage");
                    setLoading(false);
                    return;
                }
                
                console.log("Token guardado en sessionStorage:", token);
                
                const decodedUser = decodeToken(token);
                console.log("Datos completos en el token:", decodedUser);
                
                if (decodedUser.role === "Alumno") {
                    decodedUser.correo = decodedUser.correoPersonal || '';
                    decodedUser.telefono = decodedUser.celular || '';
                }
                
                setUsuario(decodedUser);
                
                // Configure profile image URL based on user ID
                if (decodedUser.id) {
                    const imageUrl = `https://gescretival-backend-usuarios-service.onrender.com/auth/image/${decodedUser.id}`;
                    setProfileImageUrl(imageUrl);
                    console.log("URL de imagen de perfil:", imageUrl);
                } else {
                    console.error("ID de usuario no disponible en el token decodificado");
                }
            } catch (error) {
                console.error("Error al procesar datos del usuario:", error);
            } finally {
                setLoading(false);
            }
        };
        
        fetchUserData();
    }, []);

    const handleImageError = () => {
        console.log("Error al cargar la imagen de perfil");
        setImageError(true);
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
            </div>
        );
    }

    if (!usuario) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-gray-500">No se pudo cargar la información del perfil</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 p-4 sm:p-6">
            <div className="max-w-3xl mx-auto">
                <div className="bg-white rounded-xl shadow-xl overflow-hidden border border-gray-100">
                    <div className="p-6 sm:p-8 bg-gradient-to-r from-blue-50 to-indigo-50">
                        <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
                            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center overflow-hidden shadow-md text-2xl font-bold text-blue-700">
                                {!imageError && profileImageUrl ? (
                                    <img 
                                        src={profileImageUrl}
                                        alt={usuario.nombreUsuario}
                                        className="w-full h-full object-cover"
                                        onError={handleImageError}
                                    />
                                ) : (
                                    usuario.nombreUsuario.charAt(0).toUpperCase()
                                )}
                            </div>

                            <div className="text-center sm:text-left">
                                <h1 className="text-2xl font-bold text-gray-900">{usuario.nombreUsuario}</h1>
                                <div className="flex items-center justify-center sm:justify-start gap-2 mt-1">
                                    <Shield className="w-4 h-4 text-blue-600" />
                                    <span className="text-sm text-gray-600">{usuario.role}</span>
                                </div>
                                <span className={`mt-2 inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                                    usuario.estado === "activo" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                                }`}>
                                    {usuario.estado === "activo" ? "● Activo" : "● Inactivo"}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="border-t border-gray-200"></div>

                    <div className="p-6 sm:p-8">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div className="space-y-4">
                                <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                                    <Shield className="w-5 h-5 text-blue-500 mt-0.5" />
                                    <div>
                                        <p className="text-sm font-medium text-gray-500">Nombre</p>
                                        <p className="text-gray-900 font-medium">{usuario.nombre || "No especificado"}</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                                    <Shield className="w-5 h-5 text-blue-500 mt-0.5" />
                                    <div>
                                        <p className="text-sm font-medium text-gray-500">Apellido</p>
                                        <p className="text-gray-900 font-medium">{usuario.apellido || "No especificado"}</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                                    <Shield className="w-5 h-5 text-blue-500 mt-0.5" />
                                    <div>
                                        <p className="text-sm font-medium text-gray-500">Código</p>
                                        <p className="text-gray-900 font-medium">{usuario.codigo || "No especificado"}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                                    <Mail className="w-5 h-5 text-blue-500 mt-0.5" />
                                    <div>
                                        <p className="text-sm font-medium text-gray-500">Correo</p>
                                        <p className="text-gray-900 font-medium">{usuario.correo || "No especificado"}</p>
                                    </div>
                                </div>

                                {usuario.role === "Alumno" && usuario.correoInstitucional && (
                                    <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                                        <Mail className="w-5 h-5 text-blue-500 mt-0.5" />
                                        <div>
                                            <p className="text-sm font-medium text-gray-500">Correo Institucional</p>
                                            <p className="text-gray-900 font-medium">{usuario.correoInstitucional}</p>
                                        </div>
                                    </div>
                                )}

                                <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                                    <Phone className="w-5 h-5 text-blue-500 mt-0.5" />
                                    <div>
                                        <p className="text-sm font-medium text-gray-500">Teléfono</p>
                                        <p className="text-gray-900 font-medium">{usuario.telefono || "No especificado"}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PerfilUsuario;