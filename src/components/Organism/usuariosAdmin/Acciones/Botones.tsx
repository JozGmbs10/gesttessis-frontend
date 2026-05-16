import { Camera, Edit2, Trash2 } from "lucide-react";
import { Usuario } from "../../../../interfaces/User";

export const ActionButtons: React.FC<{
  usuario: Usuario,
  onEdit: () => void,
  onDelete: () => void,
  onUploadPhoto: () => void,
  isMobile?: boolean
}> = ({ onEdit, onDelete, onUploadPhoto, isMobile = false }) => (
  <div className={`flex ${isMobile ? 'flex-1 gap-2' : 'flex-col sm:flex-row gap-2 justify-end'}`}>
    <button
      onClick={onUploadPhoto}
      className="inline-flex items-center justify-center px-3 py-1.5 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
    >
      <Camera className="w-4 h-4 mr-1" />
      Subir Foto
    </button>
    <button
      onClick={onEdit}
      className="inline-flex items-center justify-center px-3 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
    >
      <Edit2 className="w-4 h-4 mr-1" />
      Editar
    </button>
    <button
      onClick={onDelete}
      className="inline-flex items-center justify-center px-3 py-1.5 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
    >
      <Trash2 className="w-4 h-4 mr-1" />
      Eliminar
    </button>
  </div>
);

