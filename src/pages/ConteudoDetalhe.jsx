import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api, { mensagemDeErro } from "../api.js";
import { useAuth } from "../AuthContext.jsx";

export default function ConteudoDetalhe() {
    const { id } = useParams();
    const [conteudo, setConteudo] = useState(null);
    const [erro, setErro] = useState("");
    const { usuario } = useAuth();
    const navegar = useNavigate();

    useEffect(() => {
        api.get(`/api/conteudos/${id}`)
            .then((r) => setConteudo(r.data))
            .catch((e) => setErro(mensagemDeErro(e)));
    }, [id]);

    async function excluir() {
        if (!window.confirm("Excluir este conteúdo?")) return;
        try {
            await api.delete(`/api/conteudos/${id}`);
            navegar("/biblioteca");
        } catch (e) {
            setErro(mensagemDeErro(e));
        }
    }
    if (erro)
        return (
            <main>
                <p className="erro">{erro}</p>
                <Link to="/biblioteca">Voltar à Biblioteca</Link>
            </main>
        );
    if (!conteudo)
        return (
            <main>
                <p className="suave">Carregando...</p>
            </main>
        );
        
    return (
        <main>
            <p className="tags">
                {conteudo.tipo} {conteudo.temas.map((t) => `#${t}`).join(" ")}
            </p>
            <h1>{conteudo.titulo}</h1>
            {conteudo.autor && <p className="suave">Por {conteudo.autor}</p>}
            {conteudo.descricao && <p>{conteudo.descricao}</p>}
            {conteudo.url_externo && (
                <p>
                    <a
                        href={conteudo.url_externo}
                        target="_blank"
                        rel="noopener 
noreferrer"
                    >
                        Abrir o material
                    </a>
                </p>
            )}
            <div className="linha">
                <Link className="botao botao-contorno" to="/biblioteca">
                    Voltar
                </Link>
                {usuario?.perfil === "admin" && (
                    <>
                        <Link
                            className="botao"
                            to={`/admin/conteudos/${conteudo.id}/editar`}
                        >
                            Editar
                        </Link>
                        <button
                            type="button"
                            className="botao botao-contorno"
                            onClick={excluir}
                        >
                            Excluir
                        </button>
                    </>
                )}
            </div>
        </main>
    );
}
