import Input from "../Atoms/Input";
import iconBook from "../../img/books.png";
import { Asignatura } from "../../interfaces/asignatura";

interface AsignaturaFormProps {
  formData: Asignatura;
  errors: { [key: string]: string };
  isInModal: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onPeriodoAcademicoChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onKeyPress: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  onBlur: (e: React.FocusEvent<HTMLInputElement>) => void;
}

const AsignaturaForm: React.FC<AsignaturaFormProps> = ({
  formData,
  errors,
  isInModal,
  onChange,
  onPeriodoAcademicoChange,
  onKeyPress,
  onBlur,
}) => {
  const inputClass = `mt-1 ${isInModal ? 'text-sm' : ''}`;

  return (
    <div className="w-full space-y-4 md:space-y-8 bg-gray-50 p-6 rounded-xl border border-gray-100">
      <h3 className="flex items-center gap-2 col-span-full text-xl font-bold text-black">
        {!isInModal && <img src={iconBook} alt="Asignatura" />}
        Información de la asignatura
      </h3>
      <div
        className="grid grid-cols-1 gap-y-10 w-full mx-auto
                    md:grid md:grid-cols-2 md:gap-x-10
                    lg:grid lg:grid-cols-3 lg:gap-x-10"
      >
        <div className="w-full mx-auto">
          <label htmlFor="codigo">
            Código de asignatura<span className="text-red-500"> *</span>
          </label>
          <Input
            id="codigo"
            name="codigo"
            type="text"
            inputMode="numeric"
            maxLength={8}
            className={inputClass}
            onChange={onChange}
            onBlur={onBlur}
            value={formData.codigo.toString()}
            errorMessage={errors["codigo"]}
          />
        </div>
        <div className="w-full mx-auto">
          <label htmlFor="nombreDeCurso">
            Nombre del curso<span className="text-red-500"> *</span>
          </label>
          <Input
            id="nombreDeCurso"
            name="nombreDeCurso"
            type="text"
            className={inputClass}
            onChange={onChange}
            onBlur={onBlur}
            value={formData.nombreDeCurso}
            errorMessage={errors["nombreDeCurso"]}
          />
        </div>
        <div className="w-full mx-auto">
          <label htmlFor="seccion">
            Sección de curso<span className="text-red-500"> *</span>
          </label>
          <Input
            id="seccion"
            name="seccion"
            type="number"
            min={1}
            max={50}
            className={inputClass}
            onChange={onChange}
            onBlur={onBlur}
            value={formData.seccion.toString()}
            errorMessage={errors["seccion"]}
          />
        </div>
        <div className="w-full mx-auto">
          <label htmlFor="periodoAcademico">
            Periodo académico<span className="text-red-500"> *</span>
          </label>
          <Input
            id="periodoAcademico"
            name="periodoAcademico"
            type="text"
            inputMode="numeric"
            placeholder="Ejemplo: 2024-1"
            className={inputClass}
            onChange={onPeriodoAcademicoChange}
            onBlur={onBlur}
            value={formData.periodoAcademico}
            errorMessage={errors["periodoAcademico"]}
          />
        </div>
        <div className="w-full mx-auto">
          <label htmlFor="planEstudios">
            Plan de estudios<span className="text-red-500"> *</span>
          </label>
          <Input
            id="planEstudios"
            name="planEstudios"
            type="text"
            inputMode="numeric"
            maxLength={4}
            className={inputClass}
            onChange={onChange}
            onKeyPress={onKeyPress}
            onBlur={onBlur}
            value={formData.planEstudios}
            errorMessage={errors["planEstudios"]}
          />
        </div>
        <div className="w-full mx-auto">
          <label htmlFor="programa">Programa</label>
          <Input
            id="programa"
            name="programa"
            type="text"
            className={inputClass}
            onChange={onChange}
            value={formData.programa}
          />
        </div>
        <div className="w-full mx-auto">
          <label htmlFor="especialidad">Especialidad</label>
          <Input
            id="especialidad"
            name="especialidad"
            type="text"
            className={inputClass}
            onChange={onChange}
            value={formData.especialidad}
          />
        </div>
        <div className="w-full mx-auto">
          <label htmlFor="creditos">
            Creditos<span className="text-red-500"> *</span>
          </label>
          <Input
            id="creditos"
            name="creditos"
            type="number"
            min={1}
            className={inputClass}
            onChange={onChange}
            onBlur={onBlur}
            value={formData.creditos.toString()}
            errorMessage={errors["creditos"]}
          />
        </div>
      </div>
    </div>
  );
};

export default AsignaturaForm;
