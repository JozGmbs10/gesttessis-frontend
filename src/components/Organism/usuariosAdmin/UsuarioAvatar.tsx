import { Usuario } from "../../../interfaces/User";

export const UserAvatar: React.FC<{
  usuario: Usuario,
  fotoUrl?: string,
  onLoadPhoto: () => void
}> = ({ usuario, fotoUrl, }) => {

  if (!usuario.id) return <span className="text-gray-500 text-sm">Sin foto</span>;


  if (fotoUrl) {
    return (
      <img
        src={fotoUrl}
        alt="Foto"
        className="w-12 h-12 rounded-full object-cover shadow-sm border border-gray-200"
      />
    );
  }


  return (
    <div>
      <span className="text-gray-500 text-sm">Sin foto</span>

    </div>

  );
};
