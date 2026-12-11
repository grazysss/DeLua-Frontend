import { createContext, useContext, useEffect, useState } from "react"
import api from "./api.js"

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [usuario, setUsuario] = useState(null)
    const [carregando, setCarregando] = useState(true)

    // Ao abrir o site, se houver token guardado, descobre quem é a pessoa.
    useEffect(() => {
        if (!localStorage.getItem("delua_token")) {
            setCarregando(false);
            return;
        }

        api.get("/api/auth/eu")
            .then((resposta) => setUsuario(resposta.data.usuario))
            .catch(() => localStorage.removeItem("delua_token"))
            .finally(() => setCarregando(false));
    }, []);

    function entrar(token, dadosDoUsuario) {
        localStorage.setItem("delua_token", token);
        setUsuario(dadosDoUsuario);
    }

    function sair() {
        localStorage.removeItem("delua_token")
        setUsuario(null);
    }

    return (
        <AuthContext.Provider value={{ usuario, carregando, entrar, sair }}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext)
