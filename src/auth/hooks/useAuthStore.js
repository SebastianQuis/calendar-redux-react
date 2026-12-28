import { useDispatch, useSelector } from "react-redux";
import calendarApi from "../../api/calendarApi";
import { clearErrorMessage, onChecking, onLogin, onLogout } from "../../store/auth/authSlice";
import { clearState } from "../../store/calendar/calendarSlice";


export const useAuthStore = () => {


    const dispatch = useDispatch();
    const { status, user, errorMessage } = useSelector(state => state.auth);


    const startLogin = async ({ email, password }) => {
        dispatch(onChecking());
        try {
            const { data } = await calendarApi.post('/auth', { email, password });

            localStorage.setItem('token', data.token);
            localStorage.setItem('token-init-date', new Date().getTime());

            dispatch(onLogin({ name: data.name, uid: data.uid }));
        } catch (error) {
            // console.log(error.response.data);
            dispatch(onLogout(error.response.data.msg));
            setTimeout(() => {
                dispatch(clearErrorMessage())
            }, 10);
        }
    }

    const startRegister = async ({ name, email, password }) => {
        dispatch(onChecking());

        try {
            const { data } = await calendarApi.post('/auth/new', { name, email, password });
            // console.log("data: ", data);
            localStorage.setItem('token', data.token);
            localStorage.setItem('token-init-date', new Date().getTime());

            dispatch(onLogin({ name: data.name, uid: data.uid }));
        } catch (error) {
            // console.log(error.response.data);
            dispatch(onLogout(error.response.data.msg));
            setTimeout(() => {
                dispatch(clearErrorMessage())
            }, 10);
        }
    }

    const checkAuthToken = async () => {
        const token = localStorage.getItem('token');
        if (!token) return dispatch(onLogout());

        try {

            // console.log("token:::: ", token);
            const { data } = await calendarApi.get('/auth/renew');

            localStorage.setItem('token', data.token);
            localStorage.setItem('token-init-date', new Date().getTime());
            dispatch(onLogin({ name: data.name, uid: data.id }));
        } catch (error) {
            console.log("error: ", error);
            localStorage.removeItem('token');
            dispatch(onLogout('No se pudo renovar el token'));
        }
    }

    const startLogout = () => {
        localStorage.removeItem('token');
        dispatch(clearState());
        dispatch(onLogout());
    }


    return {
        // variables
        status,
        user,
        errorMessage,

        // metodos
        startLogin,
        startRegister,
        checkAuthToken,
        startLogout,
    }

}
