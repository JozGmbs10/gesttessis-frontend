// Expresiones para validar diferentes tipos de entrada.
const expresiones = {
    userName: /^[a-zA-Z0-9_\-]{4,20}$/,
    contraseña: /^(?!.*\s).{8,20}$/, 
    name: /^[A-Za-zÑñÁáÉéÍíÓóÚúÜü\s]+$/,
    phone: /^\d{9}$/,
    codigo: /^[A-Za-z0-9ÑñÁáÉéÍíÓóÚúÜü]{1,20}$/,
    email: /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/
};

interface FormData {
    nombreUsuario: string;
    codigoInstitucional: string;
    nombres: string;
    apellidos: string;
    correoInstitucional: string;
    correoPersonal: string;
    celular: string;
    investigador: boolean;
    encargado: boolean;
    egresado: boolean;
    contraseña: string;
}

// Función para validar el formulario global.
export function validateForm(formData: FormData): boolean {
    const entries = Object.entries(formData);
    let flag = true;

    for (const [key, value] of entries) {
        if (typeof value === 'string' && value.trim() === "") {
            if (key === "contraseña") {
                document.getElementById("id-caja")?.classList.add("campoIncorrecto");
            } else {
                document.getElementById(key)?.classList.add("campoIncorrecto");
            }
            flag = false;
        } else {
            document.getElementById(key)?.classList.remove("campoIncorrecto");
        }
    }
    return flag;
}

export function validateInputs(formData: FormData): boolean {
    const entries = Object.entries(formData);
    let flag = true;

    for (const [key, value] of entries) {
        if (!validarConExpresion(key, value)) {
            flag = false;
        }
    }
    return flag;
}

function validarConExpresion(key: string, value: string): boolean {
    switch (key) {
        case "nombreUsuario":
            if (!expresiones.userName.test(value)) {
                document.getElementById("nombreUsuarioError")?.classList.add("inputError-activo");
                document.getElementById("nombreUsuario")?.classList.add("campoIncorrecto");
                return false;
            } else {
                document.getElementById("nombreUsuarioError")?.classList.remove("inputError-activo");
            }
            break;
        case "contraseña":
            if (!expresiones.contraseña.test(value)) {
                document.getElementById("contraseñaError")?.classList.add("inputError-activo");
                document.getElementById("id-caja")?.classList.add("campoIncorrecto");
                return false;
            } else {
                document.getElementById("contraseñaError")?.classList.remove("inputError-activo");
            }
            break;
        case "nombres":
            if (!expresiones.name.test(value)) {
                document.getElementById("nombreError")?.classList.add("inputError-activo");
                document.getElementById("nombres")?.classList.add("campoIncorrecto");
                return false;
            } else {
                document.getElementById("nombreError")?.classList.remove("inputError-activo");
            }
            break;
        case "apellidos":
            if (!expresiones.name.test(value)) {
                document.getElementById("apellidosError")?.classList.add("inputError-activo");
                document.getElementById("apellidos")?.classList.add("campoIncorrecto");
                return false;
            } else {
                document.getElementById("apellidoError")?.classList.remove("inputError-activo");
            }
            break;
        case "celular":
            if (!expresiones.phone.test(value)) {
                document.getElementById("celularError")?.classList.add("inputError-activo");
                document.getElementById("celular")?.classList.add("campoIncorrecto");
                return false;
            } else {
                document.getElementById("celularError")?.classList.remove("inputError-activo");
            }
            break;
        case "codigoInstitucional":
            if (!expresiones.codigo.test(value)) {
                document.getElementById("codigoError")?.classList.add("inputError-activo");
                document.getElementById("codigoInstitucional")?.classList.add("campoIncorrecto");
                return false;
            } else {
                document.getElementById("codigoError")?.classList.remove("inputError-activo");
            }
            break;
        case "correoInstitucional":
            if (!expresiones.email.test(value)) {
                document.getElementById("correoInstitucionalError")?.classList.add("inputError-activo");
                document.getElementById("correoInstitucional")?.classList.add("campoIncorrecto");
                return false;
            } else {
                document.getElementById("correoInstitucionalError")?.classList.remove("inputError-activo");
            }
            break;
        case "correoPersonal":
            if (!expresiones.email.test(value)) {
                document.getElementById("correoPersonalError")?.classList.add("inputError-activo");
                document.getElementById("correoPersonal")?.classList.add("campoIncorrecto");
                return false;
            } else {
                document.getElementById("correoPersonalError")?.classList.remove("inputError-activo");
            }
            break;
        default:
            break;
    }
    return true;
}
