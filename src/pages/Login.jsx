import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api, { mensagemDeErro } from "../api.js";
import { useAuth } from "../AuthContext.jsx";
import Campo from "../components/Campo.jsx";
import molieres from "../../public/img/molieres.jpg"

export default function Login() {
    const [campos, setCampos] = useState({ identificador: "", senha: "" });
    const [erro, setErro] = useState("");
    const { entrar } = useAuth();
    const navegar = useNavigate();
    const mudar = (e) =>
        setCampos({ ...campos, [e.target.name]: e.target.value });

    async function enviar(evento) {
        evento.preventDefault();
        setErro("");
        try {
            const { data } = await api.post("/api/auth/login", campos);
            entrar(data.token, data.usuario);
            navegar("/");
        } catch (e) {
            setErro(mensagemDeErro(e));
        }
    }

    return (
        <main className="login">
            <div className="img-log">
                <img src="public/img/molieres.jpg" alt="ilustração feminista" />
            </div>
            <div className="login-form">

                <h1>
                    Entre no{" "}
                    <span style={{ color: "var(--lilas-escuro)" }}>DeLua</span>
                </h1>
                <form onSubmit={enviar}>
                    <Campo
                        rotulo="E-mail ou nome de usuário"
                        nome="identificador"
                        valor={campos.identificador}
                        aoMudar={mudar}
                        autoComplete="username"
                    />
                    <Campo
                        rotulo="Senha"
                        nome="senha"
                        valor={campos.senha}
                        aoMudar={mudar}
                        type="password"
                        autoComplete="current-password"
                    />
                    <p className="erro" role="alert">
                        {erro}
                    </p>
                    <button className="botao" type="submit">
                        Entrar
                    </button>{" "}
                    <Link className="botao botao-contorno" to="/cadastro">
                        Não tenho conta
                    </Link>
                </form>
            </div>
        </main>
    );
}
