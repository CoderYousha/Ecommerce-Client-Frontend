import { Navigate } from "react-router-dom";
import Login from "../pages/auth/Login";
import ForgotPassword from "../pages/auth/ForgotPassword";
import Register from "../pages/auth/Register";

function AuthRoutes(){
    return [
        {
            path: "/login",
            element: <Login />
        },
        {
            path: "/register",
            element: <Register />
        },
        {
            path: "/",
            element: <Navigate to='/login' />
        },
        {
            path: "/forgot-password",
            element: <ForgotPassword />
        },
    ];
}

export default AuthRoutes;