import axios from "axios";

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL });

// Antes de cada chamada, anexa o token guardado no login.
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("delua_token"); // armazena o token de autentificação devolvido pelo backend

    if (token) config.headers.Authorization = `Bearer ${token}`; // permite que o backend identifique quem está realizando a requisição e validar
    return config; // devolve a configuração após modificar a config
})

// Transforma qualquer erro do Axios em uma frase para mostrar na tela.
export function mensagemDeErro(erro) {
    const detalhe = erro.response?.data?.detail;
    if (typeof detalhe === "string") return detalhe;
    if (!erro.response)
        return "Não foi possível falar com o servidor. Tente de novo";
    return "Algo deu errado. Tente de novo."
}

export default api
