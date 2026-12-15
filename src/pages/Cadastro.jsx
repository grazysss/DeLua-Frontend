import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api, { mensagemDeErro } from "../api.js";
import { useAuth } from "../AuthContext.jsx";
import Campo from "../components/Campo.jsx";
import molieres from "../../public/img/molieres.jpg"

export default function Cadastro() {
    const [campos, setCampos] = useState({
        nome: "",
        nome_usuario: "",
        email: "",
        senha: "",
        confirmacao: "",
    });
    const [erro, setErro] = useState("");
    const [enviando, setEnviando] = useState(false);
    const { entrar } = useAuth();
    const navegar = useNavigate();
    const mudar = (e) =>
        setCampos({ ...campos, [e.target.name]: e.target.value });
    
    async function enviar(evento) {
        evento.preventDefault();
        setErro("");
        if (campos.senha !== campos.confirmacao) {
            setErro("A confirmação não é igual à senha.");
            return;
        }
        setEnviando(true);
        try {
            const { data } = await api.post("/api/auth/cadastro", campos);
            entrar(data.token, data.usuario);
            navegar("/");
        } catch (e) {
            setErro(mensagemDeErro(e));
            setEnviando(false);
        }
    }

    return (
        <main className="cadastro">
            <div className="img-log">
                <img src="public/img/molieres.jpg" alt="ilustração feminista" />
            </div>
            <div className="cadastro-form">
                <h1>
                    Inscreva-se no{" "}
                    <span style={{ color: "var(--lilas-escuro)" }}>DeLua</span>
                </h1>
                <form onSubmit={enviar}>
                    <Campo
                        rotulo="Nome"
                        nome="nome"
                        valor={campos.nome}
                        aoMudar={mudar}
                        autoComplete="name"
                    />
                    <Campo
                        rotulo="Nome de usuário"
                        nome="nome_usuario"
                        valor={campos.nome_usuario}
                        aoMudar={mudar}
                        autoComplete="username"
                    />
                    <Campo
                        rotulo="E-mail"
                        nome="email"
                        valor={campos.email}
                        aoMudar={mudar}
                        type="email"
                        autoComplete="email"
                    />
                    <Campo
                        rotulo="Senha"
                        nome="senha"
                        valor={campos.senha}
                        aoMudar={mudar}
                        type="password"
                        placeholder="8+ caracteres"
                        autoComplete="new-password"
                    />
                    <Campo
                        rotulo="Confirmação de senha"
                        nome="confirmacao"
                        valor={campos.confirmacao}
                        aoMudar={mudar}
                        type="password"
                        autoComplete="new-password"
                    />
                    <p className="erro" role="alert">
                        {erro}
                    </p>
                    <button className="botao" type="submit" disabled={enviando}>
                        Criar conta
                    </button>{" "}
                    <Link className="botao botao-contorno" to="/login">
                        Já tenho conta
                    </Link>
                </form>
            </div>
        </main>
    );
}
