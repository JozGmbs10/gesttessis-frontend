import React from "react";
import OptionsList from "../../Atoms/optionsList/OptionsList";
import Input from "../../Atoms/Input";
import { AgenteExterno } from "../../../interfaces/User";
import PasswordInput from "../../Atoms/PasswordInput";

interface RegistroExternoFormProps {
  formData: AgenteExterno;
  options: { label: string; value: string }[];
  selectedOption: { label: string; value: string } | null;
  errors: { [key: string]: string };
  loading: boolean;
  onSelectOption: (option: { label: string; value: string }) => void;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onKeyUp: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  onBlur: (e: React.FocusEvent<HTMLInputElement>) => void;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
}

const RegistroExternoForm: React.FC<RegistroExternoFormProps> = ({
  formData,
  options,
  selectedOption,
  errors,
  loading,
  onSelectOption,
  onChange,
  onKeyUp,
  onBlur,
  onSubmit
}) => {
  return (
    <div className="flex-1 flex flex-col items-center w-full">
      <div className="w-full max-w-md mx-auto">
        <h1 className="text-2xl md:text-3xl font-bold text-center text-black md:mb-6 md:mt-4 mb-5">
          REGISTRO EXTERNO
        </h1>
      </div>

      <form
        onSubmit={onSubmit}
        className="w-11/12 max-w-4xl bg-white grid grid-cols-1 md:grid-cols-2 gap-6 p-6 shadow-md rounded-2xl"
      >
        <div>
          <Input
            id="nombreUsuario"
            name="nombreUsuario"
            type="text"
            value={formData.nombreUsuario}
            placeholder="Usuario"
            onChange={onChange}
            onBlur={onBlur}
            onKeyUp={onKeyUp}
            className={errors.nombreUsuario ? 'border-red-500' : ''}
          />
          {errors.nombreUsuario && (
            <p className="text-sm text-red-500 mt-1">{errors.nombreUsuario}</p>
          )}
        </div>
        <div>
          <PasswordInput
            id="contraseña"
            name="contraseña"
            value={formData.contraseña}
            placeholder="Contraseña"
            onChange={onChange}
            onBlur={onBlur}
            onKeyUp={onKeyUp}
            extraClasses={errors.contraseña ? 'border-red-500' : ''}
          />
          {errors.contraseña && (
            <p className="text-sm text-red-500 mt-1">{errors.contraseña}</p>
          )}
        </div>
        <div>
          <Input
            id="nombre"
            name="nombre"
            type="text"
            value={formData.nombre}
            placeholder="Nombres"
            onChange={onChange}
            onBlur={onBlur}
            onKeyUp={onKeyUp}
            className={errors.nombre ? 'border-red-500' : ''}
          />
          {errors.nombre && (
            <p className="text-sm text-red-500 mt-1">{errors.nombre}</p>
          )}
        </div>
        <div>
          <Input
            id="necesidad"
            name="necesidad"
            type="text"
            value={formData.necesidad}
            placeholder="Necesidad"
            onChange={onChange}
            onBlur={onBlur}
            onKeyUp={onKeyUp}
            className={errors.necesidad ? 'border-red-500' : ''}
          />
          {errors.necesidad && (
            <p className="text-sm text-red-500 mt-1">{errors.necesidad}</p>
          )}
        </div>
        <div>
          <Input
            id="codigo"
            name="codigo"
            type="text"
            value={formData.codigo}
            maxLength={8}
            placeholder="Código institucional"
            onChange={onChange}
            onBlur={onBlur}
            onKeyUp={onKeyUp}
            className={errors.codigo ? 'border-red-500' : ''}
          />
          {errors.codigo && (
            <p className="text-sm text-red-500 mt-1">{errors.codigo}</p>
          )}
        </div>
        <div>
          <Input
            id="contacto"
            name="contacto"
            type="text"
            value={formData.contacto}
            placeholder="Contacto"
            onChange={onChange}
            onBlur={onBlur}
            onKeyUp={onKeyUp}
            className={errors.celular ? 'border-red-500' : ''}
          />
          {errors.celular && (
            <p className="text-sm text-red-500 mt-1">{errors.celular}</p>
          )}
        </div>
        <div>
          <Input
            id="correo"
            name="correo"
            type="correo"
            value={formData.correo}
            placeholder="Correo electrónico"
            onChange={onChange}
            onBlur={onBlur}
            onKeyUp={onKeyUp}
            className={errors.correo ? 'border-red-500' : ''}
          />
          {errors.correo && (
            <p className="text-sm text-red-500 mt-1">{errors.correo}</p>
          )}
        </div>
        <div>
          <OptionsList
            id="organizacion"
            name="organizacion"
            placeholder="Seleccione organización"
            options={options}
            value={selectedOption}
            onChange={onSelectOption}
            error={!!errors.organizacion}
          />
          {errors.organizacion && (
            <p className="text-sm text-red-500 mt-1">{errors.organizacion}</p>
          )}
        </div>
        <div className="md:col-span-2">
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 disabled:opacity-50"
            disabled={loading}
          >
            {loading ? 'Registrando...' : 'Crear Cuenta'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default RegistroExternoForm;
