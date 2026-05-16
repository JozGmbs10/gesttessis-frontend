import { Link } from "react-router-dom";
import Input from "../../Atoms/Input";
import PasswordInput from "../../Atoms/PasswordInput";
import logoUNMSM from "../../../img/logounmsm.png"
import "./Login.css";
import helpIcon from "../../../img/help.svg";

interface LoginFormProps {
  userInput: string;
  password: string;
  rememberMe: boolean;
  setUserInput: (value: string) => void;
  setPassword: (value: string) => void;
  setRememberMe: (value: boolean) => void;
  disableCopyPaste: (e: React.ClipboardEvent<HTMLInputElement>) => void;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
}

const LoginForm: React.FC<LoginFormProps> = ({
  userInput,
  password,
  rememberMe,
  setUserInput,
  setPassword,
  setRememberMe,
  disableCopyPaste,
  onSubmit
}) => {

  return (
    <div className="bg-gray-100 flex flex-col w-full flex-grow items-center">
      <img src={logoUNMSM} alt="Logo" className="w-40 my-4 md:w-52" />
      <div className="flex flex-col items-center justify-center flex-grow mb-16">
        <h1 className="text-3xl font-bold text-center text-black mb-10">
          PORTAL DE GESTIÓN DE TESIS
        </h1>
        <form onSubmit={onSubmit} className="flex flex-col justify-start space-y-6 text-sm">
          <Input
            id="username"
            value={userInput}
            type="text"
            placeholder="Usuario"
            onChange={(e) => setUserInput(e.target.value)}
            onCopy={disableCopyPaste}
            onPaste={disableCopyPaste}
          />
          <PasswordInput
            id="password"
            value={password}
            placeholder="Contraseña"
            onChange={(e) => setPassword(e.target.value)}
            onCopy={disableCopyPaste}
            onPaste={disableCopyPaste}
          />
          <div className="flex justify-start items-center">
            <label className="cursor-pointer label p-0">
              <input
                type="checkbox"
                id="rememberMe"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="checkbox [--chkbg:#646cff] mr-2 scale-75"
              />
              <span className="label-text">Recordarme</span>
            </label>
            <span className="ml-2 tooltip" data-tip="Si marcas esta opción, no tendrás que volver a escribir tu usuario la próxima vez que inicies sesión.">
              <img src={helpIcon} alt="help" className="w-5 cursor-pointer" />
            </span>
          </div>
          <button type="submit" className="btn my-btn-primary w-full">
            Iniciar sesión
          </button>
          <span>¿No tienes una cuenta?{" "}
            <Link to="/preregistro">
              Registrarse
            </Link>
          </span>
        </form>
      </div>
    </div>
  );
};

export default LoginForm;
