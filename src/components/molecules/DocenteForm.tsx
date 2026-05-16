import Input from "../Atoms/Input";
import teacher from "../../img/teacher.png";
import { Asignatura } from "../../interfaces/asignatura";

interface DocenteFormProps {
  formData: Asignatura;
  errors: { [key: string]: string };
  isInModal: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur: (e: React.FocusEvent<HTMLInputElement>) => void;
  onKeyPress: (e: React.KeyboardEvent<HTMLInputElement>) => void;
}

const DocenteForm: React.FC<DocenteFormProps> = ({
  formData,
  errors,
  isInModal,
  onChange,
  onBlur,
  onKeyPress,
}) => {
  const inputClass = `mt-1 ${isInModal ? 'text-sm' : ''}`;

  return (
    <div className="w-full space-y-4 md:space-y-8 bg-gray-50 p-6 rounded-xl border border-gray-100">
      <h3 className="flex items-center gap-2 col-span-full text-xl font-bold text-black">
        {!isInModal && <img src={teacher} alt="Docente" />}
        Datos del docente
      </h3>
      <div
        className="grid grid-cols-1 gap-y-10 w-full mx-auto
                   md:grid md:grid-cols-2 md:gap-x-10
                   lg:grid lg:grid-cols-3 lg:gap-x-10"
      >
        <div className="w-full mx-auto">
          <label htmlFor="profesor.codigo">
            Código de docente<span className="text-red-500"> *</span>
          </label>
          <Input
            id="profesor.codigo"
            name="profesor.codigo"
            type="text"
            maxLength={6}
            className={inputClass}
            onChange={onChange}
            onKeyPress={onKeyPress}
            onBlur={onBlur}
            value={formData.profesor.codigo}
            errorMessage={errors["profesor.codigo"]}
          />
        </div>
        <div className="w-full mx-auto">
          <label htmlFor="profesor.nombre">
            Nombres<span className="text-red-500"> *</span>
          </label>
          <Input
            id="profesor.nombre"
            name="profesor.nombre"
            type="text"
            className={inputClass}
            onChange={onChange}
            onBlur={onBlur}
            value={formData.profesor.nombre}
            errorMessage={errors["profesor.nombre"]}
          />
        </div>
        <div className="w-full mx-auto">
          <label htmlFor="profesor.apellido">
            Apellidos<span className="text-red-500"> *</span>
          </label>
          <Input
            id="profesor.apellido"
            name="profesor.apellido"
            type="text"
            className={inputClass}
            onChange={onChange}
            onBlur={onBlur}
            value={formData.profesor.apellido}
            errorMessage={errors["profesor.apellido"]}
          />
        </div>
        <div className="w-full mx-auto">
          <label htmlFor="profesor.telefono">Celular</label>
          <Input
            id="profesor.telefono"
            name="profesor.telefono"
            type="tel"
            maxLength={9}
            className={inputClass}
            onChange={onChange}
            onKeyPress={onKeyPress}
            onBlur={onBlur}
            value={formData.profesor.telefono}
            errorMessage={errors["profesor.telefono"]}
          />
        </div>
        <div className="w-full mx-auto">
          <label htmlFor="profesor.correoPersonal">Correo electrónico</label>
          <Input
            id="profesor.correoPersonal"
            name="profesor.correoPersonal"
            type="text"
            className={inputClass}
            onChange={onChange}
            onBlur={onBlur}
            value={formData.profesor.correoPersonal}
            errorMessage={errors["profesor.correoPersonal"]}
          />
        </div>
        {!isInModal && (
          <>
            <div className="w-full mx-auto flex items-center col-start-1">
              <label className="align-top mb-0">Es investigador</label>
              <input
                id="profesor.investigador"
                type="checkbox"
                className="checkbox [--chkbg:var(--primary-color)] ml-4"
                checked={formData.profesor.investigador}
                onChange={onChange}
              />
            </div>
            <div className="w-full mx-auto flex items-center">
              <label className="align-top mb-0">Es encargado de escuela</label>
              <input
                id="profesor.encargadoEscuela"
                type="checkbox"
                className="checkbox [--chkbg:var(--primary-color)] ml-4"
                checked={formData.profesor.encargadoEscuela}
                onChange={onChange}
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default DocenteForm;
