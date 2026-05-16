import React from "react";
import OptionsList from "../../Atoms/optionsList/OptionsList";
import Input from "../../Atoms/Input";
import TextArea from "../../Atoms/TextArea";
import helpIcon from "../../../img/help.svg";
import memoIcon from "../../../img/memo.png";
import { IdeaSeparada, IdeaUsada } from "../../../interfaces/idea";

interface SeguimientoIdeaFormProps {
  ideasOptions: { label: string; value: IdeaSeparada }[];
  selectedIdea: { label: string; value: IdeaSeparada } | null;
  formDataNewIdea: IdeaUsada;
  errors: { [key: string]: string };
  onSelectIdea: (selectedOption: { label: string; value: any } | null) => void;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onTextAreaChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  onKeyPress: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  onBlur: (e: React.FocusEvent<HTMLInputElement>) => void;
}

const SeguimientoIdeaForm: React.FC<SeguimientoIdeaFormProps> = ({
  ideasOptions,
  selectedIdea,
  formDataNewIdea,
  errors,
  onSelectIdea,
  onChange,
  onTextAreaChange,
  onKeyPress,
  onBlur,
}) => {
  return (
    <>
      {/* Sección: Selección de idea separada */}
      <div className="w-full space-y-4 md:space-y-8 bg-gray-50 p-6 rounded-xl border border-gray-100">
        <div className="grid grid-cols-1 gap-y-8 w-full mx-auto
                    md:grid md:grid-cols-2 md:gap-x-10
                    lg:grid lg:grid-cols-3 lg:gap-x-10">
          <div className='w-full mx-auto'>
            <label htmlFor="codigoIdea">
              Código de idea separada<span className="text-red-500"> *</span>
            </label>
            <OptionsList
              id="codigoIdea"
              name="codigoIdea"
              placeholder="Seleccione código"
              extraClasses="mt-1"
              options={ideasOptions}
              value={selectedIdea}
              onChange={onSelectIdea}
            />
          </div>
        </div>
      </div>

      {/* Sección: Nueva Información de la Idea */}
      <div className="w-full space-y-4 md:space-y-8 bg-gray-50 p-6 rounded-xl border border-gray-100">
        <h3 className="flex items-center gap-2 text-xl font-bold text-black">
          <img src={memoIcon} alt="memo" /> Nueva Información de la Idea
        </h3>
        <div className="grid grid-cols-1 gap-y-8 w-full mx-auto
                    md:grid md:grid-cols-2 md:gap-x-10
                    lg:grid lg:grid-cols-3 lg:gap-x-10">
          <div className='w-full mx-auto'>
            <label htmlFor="nombre_actual">Nombre</label>
            <TextArea
              id="nombre_actual"
              name="nombre_actual"
              rows={2}
              placeholder="Ingresa el nombre actualizado de la idea"
              extraClasses="mt-1"
              onChange={onTextAreaChange}
              value={formDataNewIdea.nombre_actual}
            />
            <span className="text-sm text-gray-500 float-right">
              {formDataNewIdea.nombre_actual.length}/140
            </span>
          </div>
          <div className='w-full mx-auto'>
            <label htmlFor="objetivo_actual">Objetivo</label>
            <TextArea
              id="objetivo_actual"
              name="objetivo_actual"
              rows={2}
              placeholder="Especifica el objetivo actualizado de la idea"
              extraClasses="mt-1"
              onChange={onTextAreaChange}
              value={formDataNewIdea.objetivo_actual}
            />
            <span className="text-sm text-gray-500 float-right">
              {formDataNewIdea.objetivo_actual.length}/140
            </span>
          </div>
          <div className='w-full mx-auto'>
            <label htmlFor="reporte_final">Reporte final</label>
            <TextArea
              id="reporte_final"
              name="reporte_final"
              rows={2}
              placeholder="Proporciona el reporte final"
              extraClasses="mt-1"
              onChange={onTextAreaChange}
              value={formDataNewIdea.reporte_final}
            />
          </div>
          <div className='w-full mx-auto'>
            <label htmlFor="codigo_autor_actual" className="flex items-center">
              Código de autor(es) <span className="text-red-500"> *</span>
              <span className="ml-2 tooltip" data-tip="Ingresa 1 o 2 códigos de autor, cada uno de 8 dígitos. Se separan por coma automáticamente. Ejemplo: 12345678, 23456789.">
                <img src={helpIcon} alt="help" className="w-5 cursor-pointer" />
              </span>
            </label>
            <Input
              id="codigo_autor_actual"
              name="codigo_autor_actual"
              type="text"
              inputMode="numeric"
              className="mt-1"
              onChange={onChange}
              onBlur={onBlur}
              value={formDataNewIdea.codigo_autor_actual.join(", ")}
              errorMessage={errors["codigo_autor_actual"]}
            />
          </div>
          <div className='w-full mx-auto'>
            <label htmlFor="codigo_asignatura">Código de asignatura<span className="text-red-500"> *</span></label>
            <Input
              id="codigo_asignatura"
              name="codigo_asignatura"
              type="text"
              inputMode="numeric"
              maxLength={8}
              className="mt-1"
              onChange={onChange}
              onKeyPress={onKeyPress}
              onBlur={onBlur}
              value={formDataNewIdea.codigo_asignatura}
              errorMessage={errors["codigo_asignatura"]}
            />
          </div>
          <div className='w-full mx-auto'>
            <label htmlFor="seccion">Sección<span className="text-red-500"> *</span></label>
            <Input
              id="seccion"
              name="seccion"
              type="number"
              min={1}
              max={50}
              className="mt-1"
              onChange={onChange}
              onBlur={onBlur}
              value={formDataNewIdea.seccion}
              errorMessage={errors["seccion"]}
            />
          </div>
          <div className='w-full mx-auto'>
            <label htmlFor="codigo_profesor">Código de profesor<span className="text-red-500"> *</span></label>
            <Input
              id="codigo_profesor"
              name="codigo_profesor"
              type="text"
              maxLength={6}
              className="mt-1"
              onChange={onChange}
              onKeyPress={onKeyPress}
              onBlur={onBlur}
              value={formDataNewIdea.codigo_profesor}
              errorMessage={errors["codigo_profesor"]}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default SeguimientoIdeaForm;
