import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api, { mensagemDeErro } from "../api.js";
import { useAuth } from "../AuthContext.jsx";

// O círculo com a inicial no cabeçalho. Ao passar o mouse (ou tocar), abre um cartãozinho com os dados da conta.
export default function MenuPerfil() {
    const { usuario, sair } = useAuth();
    const navegar = useNavigate();
    const [aberto, setAberto] = useState(false);

    const ehAdmin = usuario.perfil === "admin";
    const inicial = usuario.nome.charAt(0).toUpperCase();

    function fechar() {
        setAberto(false);
    }

    function sairDaConta() {
        fechar();
        sair();
        navegar("/");
    }

    async function excluirConta() {
        const confirmou = window.confirm(
            "Excluir sua conta e tudo o que está ligado a ela (curtidas e salvos)? Isso não pode ser desfeito."
        );
        if (!confirmou) return;
        try {
            await api.delete("/api/auth/eu");
            sairDaConta();
        } catch (e) {
            alert(mensagemDeErro(e));
        }
    }

    return (
        <div
            className="menu-perfil"
            onMouseEnter={() => setAberto(true)}
            onMouseLeave={fechar}
            onKeyDown={(e) => e.key === "Escape" && fechar()}
        >
            <button
                type="button"
                className="avatar"
                aria-label="Minha conta"
                aria-expanded={aberto}
                onClick={() => setAberto(!aberto)}
            >
                {inicial}
            </button>

            {aberto && (
                <div className="menu-perfil-cartao">
                    <div className="menu-perfil-caixa">
                        <div className="menu-perfil-topo">
                            <div className="menu-perfil-avatar" aria-hidden="true">{inicial}</div>
                            <div>
                                <p className="menu-perfil-nome">{usuario.nome}</p>
                                <p className="menu-perfil-info">@{usuario.nome_usuario}</p>
                                <p className="menu-perfil-info">{usuario.email}</p>
                            </div>
                        </div>

                        <nav className="menu-perfil-links">
                            <Link to="/salvos" onClick={fechar}>Meus salvos</Link>
                            {ehAdmin && (
                                <Link to="/admin/conteudos/novo" onClick={fechar}>Novo conteúdo</Link>
                            )}
                            <button type="button" onClick={sairDaConta}>Sair da conta</button>
                        </nav>

                        {!ehAdmin && (
                            <button type="button" className="menu-perfil-excluir" onClick={excluirConta}>
                                Excluir minha conta
                            </button>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}