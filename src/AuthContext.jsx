import { createContext, useContext, useEffect, useState } from "react"
import api from "./api.js"

const AuthContext = createContext(null); // cria um contexto de autenticação como nulo inicialmente

export function AuthProvider({ children }) {
    const [usuario, setUsuario] = useState(null)
    const [carregando, setCarregando] = useState(true)

    // Ao abrir o site, se houver token guardado, descobre quem é a pessoa.
    useEffect(() => {
        if (!localStorage.getItem("delua_token")) { // procura um token no localStorage
            setCarregando(false);
            return;
        }

        api.get("/api/auth/eu") // se existir um token, o front tenta descobrir quem está autenticando
            .then((resposta) => setUsuario(resposta.data.usuario)) // responde com os dados do usuário e atualiza o setUsuario
            .catch(() => localStorage.removeItem("delua_token")) // quando a requisição falha
            .finally(() => setCarregando(false)); // termina o carregamento
    }, []);

    function entrar(token, dadosDoUsuario) {
        localStorage.setItem("delua_token", token);
        setUsuario(dadosDoUsuario);
    }

    function sair() { // logout
        localStorage.removeItem("delua_token")
        setUsuario(null);
    }

    return (
        <AuthContext.Provider value={{ usuario, carregando, entrar, sair }}>
            {children} 
        </AuthContext.Provider>
    ) // disponibiliza os dados para os componentes
}

export const useAuth = () => useContext(AuthContext) // esse hook acessa os valores disponib. pelo contexto
