import { useState, useEffect } from "react";
import { registerRequest, loginRequest, verifyTokenRequest, logoutRequest } from '../api/auth';
import { AuthContext } from "./UseAuthContext";

export const AuthProvider = ( { children }) =>{
    const [user, setUser] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [errors, setErrors] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isAdmin, setIsAdmin] = useState(false);

    const signUp = async ( user ) =>{
        try {
            const res = await registerRequest( user );
            setUser(res.data);
            setIsAuthenticated(true);
            setIsLoading(false);
            setIsAdmin(false);
        } catch (error) {
            setErrors(error.response.data.message);
        }
    }//Fin de signup

    const signIn = async ( user ) =>{
        try {
            const res = await loginRequest( user );
            setUser(res.data);
            setIsAuthenticated(true);
            setIsLoading(false);
            setIsAdmin(res.data.isAdmin);
        } catch (error) {
            setErrors(error.response.data.message);
        }
    }//Fin de signIn

    //Use effect para borrar los errores (5 segundos)
    useEffect ( ()=>{
        if (errors.length > 0){
            const timer = setTimeout( ()=>{ setErrors([]); }, 5000)
            return ()=>clearTimeout(timer);
        }
    }, [errors]);

    //UseEffect para verificar la sesión del usuario
    useEffect( ()=>{
        async function checkLogin() {
            try {
                const res = await verifyTokenRequest();
                setIsAuthenticated(true);
                setUser(res.data);
                setIsAdmin(res.data.isAdmin);
            } catch (error) {
                setIsAuthenticated(false);
                setUser(null);
                setIsAdmin(false);
            } finally {
                setIsLoading(false);
            }
        };
        checkLogin();
    }, [ ]);

    //Función para cerrar sesión
    const logOut = async ()=>{
        //Esperamos a que el servidor borre la cookie antes de limpiar la sesión
        try {
            await logoutRequest();
        } catch (error) {
            console.log(error);
        }
        setIsAuthenticated(false);
        setUser(null);
        setIsAdmin(false);
        setIsLoading(false); //sin sesión: las rutas protegidas redirigen a /login
    };//Fin de logOut

    return (
        <AuthContext.Provider value = { {
            signUp,
            user,
            isAuthenticated,
            errors,
            signIn,
            isLoading,
            isAdmin,
            logOut
        } } >
            {children}
        </AuthContext.Provider>
    )
}
