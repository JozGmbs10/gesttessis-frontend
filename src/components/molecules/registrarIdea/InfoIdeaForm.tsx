import iconMemo from "../../../img/memo.png";
import { MultiSelect } from "react-multi-select-component";
import TextArea from "../../Atoms/TextArea";
import { IdeaCreacion } from "../../../interfaces/idea";
import { ArrowRenderer, ClearIcon, customStrings } from "../../../utils/multiSelectStyles";

interface InfoIdeaFormProps {
  formData: IdeaCreacion;
  categoriasOptions: { label: string; value: any }[];
  subCategoriasOptions: { label: string; value: any }[];
  selectedCategorias: { label: string; value: any }[];
  selectedSubCategorias: { label: string; value: any }[];
  onTextAreaChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  onSelectCategorias: (selectedOption: { label: string; value: any }[]) => void;
  onSelectSubCategorias: (selectedOption: { label: string; value: any }[]) => void;
}

const InfoIdeaForm: React.FC<InfoIdeaFormProps> = ({
  formData,
  categoriasOptions,
  subCategoriasOptions,
  selectedCategorias,
  selectedSubCategorias,
  onTextAreaChange,
  onSelectCategorias,
  onSelectSubCategorias,
}) => {
  return (
    <div className="w-full space-y-8 bg-gray-50 p-6 rounded-xl border border-gray-100">
      <h3 className="flex items-center gap-2 text-xl font-bold text-black">
        <img src={iconMemo} alt="" />Información de la idea
      </h3>
      <div className="grid grid-cols-1 gap-y-10 w-full mx-auto
                md:grid md:grid-cols-2 md:gap-x-10
                lg:grid lg:grid-cols-3 lg:gap-x-10">
        <div className='w-full mx-auto'>
          <label htmlFor="nombre">Nombre<span className="text-red-500"> *</span></label>
          <TextArea
            id="nombre"
            name="nombre"
            rows={2}
            placeholder="Describe tu idea brevemente"
            extraClasses='mt-1'
            onChange={onTextAreaChange}
            value={formData.nombre}
          />
          <span className="text-sm text-gray-500 float-right">
            {formData.nombre.length}/140
          </span>
        </div>
        <div className='w-full mx-auto'>
          <label htmlFor="objetivo">Objetivo<span className="text-red-500"> *</span></label>
          <TextArea
            id="objetivo"
            name="objetivo"
            rows={2}
            placeholder="¿Qué busca lograr tu idea?"
            extraClasses='mt-1'
            onChange={onTextAreaChange}
            value={formData.objetivo}
          />
          <span className="text-sm text-gray-500 float-right">
            {formData.objetivo.length}/140
          </span>
        </div>
        <div className='w-full mx-auto'>
          <label htmlFor="impacto_social">Impacto social<span className="text-red-500"> *</span></label>
          <TextArea
            id="impacto_social"
            name="impacto_social"
            rows={2}
            placeholder="¿Cómo beneficia a la sociedad?"
            onChange={onTextAreaChange}
            value={formData.impacto_social}
            extraClasses='mt-1'
          />
          <span className="text-sm text-gray-500 float-right">
            {formData.impacto_social.length}/140
          </span>
        </div>
        <div className='w-full mx-auto'>
          <label htmlFor="categorias">Categoría</label>
          <MultiSelect
            className="mt-1"
            options={categoriasOptions}
            value={selectedCategorias}
            onChange={onSelectCategorias}
            labelledBy="Seleccionar"
            hasSelectAll={false}
            overrideStrings={customStrings}
            ArrowRenderer={ArrowRenderer}
            ClearIcon={<ClearIcon />}
          />
        </div>
        <div className='w-full mx-auto'>
          <label htmlFor="subCategoria">Subcategoría</label>
          <MultiSelect
            className="mt-1"
            options={subCategoriasOptions}
            value={selectedSubCategorias}
            onChange={onSelectSubCategorias}
            labelledBy="Seleccionar"
            hasSelectAll={false}
            overrideStrings={customStrings}
            ArrowRenderer={ArrowRenderer}
            ClearIcon={<ClearIcon />}
          />
        </div>
      </div>
    </div>
  );
};

export default InfoIdeaForm;
