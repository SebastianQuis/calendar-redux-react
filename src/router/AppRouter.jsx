import { Navigate, Route, Routes } from "react-router-dom";
import { LoginPage } from "../auth/pages/LoginPage";
import CalendarPage from "../calendar/pages/CalendarPage";
import { useAuthStore } from "../auth/hooks/useAuthStore";
import { useEffect } from "react";

export const AppRouter = () => {

    // const authStatus = 'no-authenticated'; //'authenticated';
    const { status, checkAuthToken } = useAuthStore();


    // eslint-disable-next-line react-hooks/rules-of-hooks
    useEffect(() => {
        // console.log("checkAuthToken")
        checkAuthToken();
    }, []);


    if (status === 'checking') {
        return (
            <>
                <h3>cargando..</h3>
            </>
        )
    }


    return (
        <Routes>

            {
                (status === 'not-authenticated')
                    ? (
                        <>
                            <Route path="/auth/*" element={<LoginPage />} />
                            <Route path="/*" element={<Navigate to={"/auth/login"} />} />
                        </>
                    )
                    : (
                        <>
                            <Route path="/" element={<CalendarPage />} />
                            <Route path="/*" element={<Navigate to={"/"} />} />
                        </>
                    )
            }

        </Routes>
    )
}






