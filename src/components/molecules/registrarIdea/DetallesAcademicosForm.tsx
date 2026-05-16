import iconStudent from "../../../img/student.png";
import OptionsList from "../../Atoms/optionsList/OptionsList";

interface DetallesAcademicosFormProps {
  asignaturasOptions: { label: string; value: string }[];
  seccionesOptions: { label: string; value: string }[];
  gruposOptions: { label: string; value: string }[];
  selectedCurso: { label: string; value: string } | null;
  selectedSeccion: { label: string; value: string } | null;
  selectedGrupo: { label: string; value: string } | null;
  onSelectAsignatura: (selectedOption: { label: string; value: any }) => void;
  onSelectSeccion: (selectedOption: { label: string; value: any }) => void;
  onSelectGrupo: (selectedOption: { label: string; value: any }) => void;
}

const DetallesAcademicosForm: React.FC<DetallesAcademicosFormProps> = ({
  asignaturasOptions,
  seccionesOptions,
  gruposOptions,
  selectedCurso,
  selectedSeccion,
  selectedGrupo,
  onSelectAsignatura,
  onSelectSeccion,
  onSelectGrupo,
}) => {

  return (
    <div className="w-full space-y-8 bg-gray-50 p-6 rounded-xl border border-gray-100">
      <h3 className="flex items-center gap-2 text-xl font-bold text-black">
        <img src={iconStudent} alt="" />Detalles académicos
      </h3>
      <div className="grid grid-cols-1 gap-y-10 w-full mx-auto
                md:grid md:grid-cols-2 md:gap-x-10
                lg:grid lg:grid-cols-3 lg:gap-x-10">
        <div className='w-full mx-auto'>
          <label htmlFor="codigo_asignatura">Asignatura<span className="text-red-500"> *</span></label>
          <OptionsList
            id='codigo_asignatura'
            name='codigo_asignatura'
            placeholder='Seleccionar...'
            extraClasses='mt-1'
            options={asignaturasOptions}
            value={selectedCurso}
            onChange={onSelectAsignatura}
          />
        </div>
        <div className='w-full mx-auto'>
          <label htmlFor="seccion">Sección<span className="text-red-500"> *</span></label>
          <OptionsList
            id='seccion'
            name='seccion'
            placeholder='Seleccionar...'
            extraClasses='mt-1'
            options={seccionesOptions}
            value={selectedSeccion}
            onChange={onSelectSeccion}
          />
        </div>
        <div className='w-full mx-auto'>
          <label htmlFor="codigos_autores">Código de autor(es)<span className="text-red-500"> *</span></label>
          <OptionsList
            id='codigos_autores'
            name='codigos_autores'
            placeholder='Seleccionar...'
            extraClasses='mt-1'
            options={gruposOptions}
            value={selectedGrupo}
            onChange={onSelectGrupo}
          />
        </div>
      </div>
    </div>

  );
};

export default DetallesAcademicosForm;
