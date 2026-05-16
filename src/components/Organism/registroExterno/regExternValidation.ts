// Expresiones para validar diferentes tipos de entrada.
const expresiones = {
    userName: /^[a-zA-Z0-9_]{5,20}$/,
    contraseña: /^(?!.*\s).{8,20}$/,
    name: /^[A-Za-zÑñÁáÉéÍíÓóÚúÜü\s]+$/,
    phone: /^\d{9}$/,
    codigo: /^[A-Za-z0-9ÑñÁáÉéÍíÓóÚúÜü]{8,8}$/,
    // codigo: /^[A-Za-z0-9ÑñÁáÉéÍíÓóÚúÜü]{1,20}$/,
    rol: /^[A-Za-zÑñÁáÉéÍíÓóÚúÜü\s]{6,20}$/,
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
}

interface FormData {
    nombreUsuario: string;
    contraseña: string;
    nombre: string;
    necesidad: string;
    contacto: string;
    codigo: string;
    // role: string;
    organizacion: string;
}

// Función para validar el formulario global.
export function validateForm(formData: FormData): boolean {

    // Obtener todas las entradas clave-valor del objeto formData.
    const entries = Object.entries(formData);
    let flag = true;

    // Iterar sobre cada entrada.
    for (const [key, value] of entries) {
        // Verificar si el valor está vacío.
        console.log(key)
        console.log(value)
        if (typeof value === 'string' && value.trim() === "") {
            if (key == "contraseña") {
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
    // Obtener todas las entradas clave-valor del objeto formData.
    const entries = Object.entries(formData);
    let flag = true;

    // Iterar sobre cada entrada.
    for (const [key, value] of entries) {
        // if (!expresiones.phone.test(value)) {
        //     document.getElementById("phoneError")?.classList.add("inputError-activo")
        //     document.getElementById("phone")?.classList.add("campoIncorrecto")
        //     return false
        // } else {
        //     document.getElementById("phoneError")?.classList.remove("inputError-activo")
        // }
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
                document.getElementById("nombreUsuarioError")?.classList.add("inputError-activo")
                document.getElementById("nombreUsuario")?.classList.add("campoIncorrecto")
                return false
            } else {
                document.getElementById("nombreUsuarioError")?.classList.remove("inputError-activo")
            }
            break;
        case "contraseña":
            if (!expresiones.contraseña.test(value)) {
                document.getElementById("contraseñaError")?.classList.add("inputError-activo")
                document.getElementById("id-caja")?.classList.add("campoIncorrecto")
                return false
            } else {
                document.getElementById("contraseñaError")?.classList.remove("inputError-activo")
            }
            break;
        case "nombre":
            if (!expresiones.name.test(value)) {
                document.getElementById("nombreError")?.classList.add("inputError-activo")
                document.getElementById("nombre")?.classList.add("campoIncorrecto")
                return false
            } else {
                document.getElementById("nombreError")?.classList.remove("inputError-activo")
            }
            break;
        case "contacto":
            if (!expresiones.phone.test(value)) {
                document.getElementById("contactoError")?.classList.add("inputError-activo")
                document.getElementById("contacto")?.classList.add("campoIncorrecto")
                return false
            } else {
                document.getElementById("contactoError")?.classList.remove("inputError-activo")
            }
            break;
        case "codigo":
            if (!expresiones.codigo.test(value)) {
                document.getElementById("codigoError")?.classList.add("inputError-activo")
                document.getElementById("codigo")?.classList.add("campoIncorrecto")
                return false
            } else {
                document.getElementById("codigoError")?.classList.remove("inputError-activo")
            }
            break;
        case "email":
            if (!expresiones.email.test(value)) {
                document.getElementById("emailError")?.classList.add("inputError-activo")
                document.getElementById("email")?.classList.add("campoIncorrecto")
                return false
            } else {
                document.getElementById("emailError")?.classList.remove("inputError-activo")
            }
            break;
        default:
            break;
    }
    return true
}
