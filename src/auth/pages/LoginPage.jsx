import { useEffect } from 'react';
import { useAuthStore } from '../hooks/useAuthStore';
import { useForm } from '../hooks/useForm';
import './LoginPage.css';
import swal from 'sweetalert';

const loginForm = {
    loginEmail: '',
    loginPassword: '',
}

const registerForm = {
    registerName: '',
    registerEmail: '',
    registerPassword: '',
    registerPassword2: '',
}



export const LoginPage = () => {

    const { loginEmail, loginPassword, onInputChange: onLoginInputChange } = useForm(loginForm);
    const { registerName, registerEmail, registerPassword, registerPassword2, onInputChange } = useForm(registerForm);

    const { startRegister, startLogin, errorMessage } = useAuthStore();


    const loginSubmit = (event) => {
        // console.log('loginSubmit');
        event.preventDefault();
        startLogin({ email: loginEmail, password: loginPassword });
    }

    const registerSubmit = async (event) => {
        event.preventDefault();

        if (registerPassword !== registerPassword2) {
            swal('Error', 'Las contraseñas deben ser iguales', 'error');
        }

        startRegister({ name: registerName, email: registerEmail, password: registerPassword });
        swal('Success', 'Registro exitoso', 'success');
        // onResetForm();
    }


    useEffect(() => {
        console.log("errorMessage", errorMessage);
        if (errorMessage) {
            swal('Error', errorMessage, 'error');
        }
    }, [errorMessage])




    return (
        <div className="container login-container">
            <div className="row">
                <div className="col-md-6 login-form-1">
                    <h3>Ingreso</h3>
                    <form onSubmit={loginSubmit}>
                        <div className="form-group mb-2">
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Correo"
                                name='loginEmail'
                                value={loginEmail}
                                onChange={onLoginInputChange}
                            />
                        </div>
                        <div className="form-group mb-2">
                            <input
                                type="password"
                                className="form-control"
                                placeholder="Contraseña"
                                name='loginPassword'
                                value={loginPassword}
                                onChange={onLoginInputChange}
                            />
                        </div>
                        <div className="form-group mb-2">
                            <input
                                type="submit"
                                className="btnSubmit"
                                value="Login"
                            />
                        </div>
                    </form>
                </div>

                <div className="col-md-6 login-form-2">
                    <h3>Registro</h3>
                    <form onSubmit={registerSubmit}>
                        <div className="form-group mb-2">
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Nombre"
                                name='registerName'
                                value={registerName}
                                onChange={onInputChange}
                            />
                        </div>
                        <div className="form-group mb-2">
                            <input
                                type="email"
                                className="form-control"
                                placeholder="Correo"
                                name='registerEmail'
                                value={registerEmail}
                                onChange={onInputChange}
                            />
                        </div>
                        <div className="form-group mb-2">
                            <input
                                type="password"
                                className="form-control"
                                placeholder="Contraseña"
                                name='registerPassword'
                                value={registerPassword}
                                onChange={onInputChange}
                            />
                        </div>

                        <div className="form-group mb-2">
                            <input
                                type="password"
                                className="form-control"
                                placeholder="Repita la contraseña"
                                name='registerPassword2'
                                value={registerPassword2}
                                onChange={onInputChange}
                            />
                        </div>

                        <div className="form-group mb-2">
                            <input
                                type="submit"
                                className="btnSubmit"
                                value="Crear cuenta" />
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}