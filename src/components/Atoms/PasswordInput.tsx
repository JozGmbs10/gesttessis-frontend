import { useState } from 'react';
import iconVisibility from '../../img/icon-visibility.svg';
import iconVisibilityOff from '../../img/icon-visibility-off.svg';
import '../../App.css'

interface PasswordInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    id?: string;
    name?: string;
    idCaja?: string;
    extraClasses?: string;
}

const PasswordInput: React.FC<PasswordInputProps> = ({ id, name, idCaja, extraClasses = '', ...rest }) => {
    const [showPassword, setShowPassword] = useState(false);
    const classes = `myinput pr-0 input-bordered bg-white flex items-center w-full mx-auto ${extraClasses}`;

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    return (
        <label id={idCaja} className={classes}>
            <input id={id} name={name} type={showPassword ? "text" : "password"} className=" w-full py-2 bg-white text-black border-none focus:outline-none" {...rest} />
            <span onClick={togglePasswordVisibility} className="px-4 flex justify-center items-center cursor-pointer" >
                <img
                    src={showPassword ? iconVisibility : iconVisibilityOff}
                    alt={showPassword ? "Ojo abierto" : "Ojo cerrado"}
                    className="w-7 opacity-60"
                />
            </span>
        </label>
    );
};

export default PasswordInput;