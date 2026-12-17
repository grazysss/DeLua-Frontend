import { useState } from "react";
import { Bookmark, Heart } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import api, { mensagemDeErro } from "../api.js";
import { useAuth } from "../AuthContext.jsx";

// Um conteúdo da Biblioteca, com a capa e os botões de curtir e salvar.
// Usado na Biblioteca e em Meus salvos.
export default function CartaoConteudo({ conteudo, aoMudar, ocupado = false }) {
    const { usuario } = useAuth();
    const navegar = useNavigate();
    const [enviando, setEnviando] = useState(false);
    const [imagemQuebrou, setImagemQuebrou] = useState(false);

    async function alternar(caminho, ativo) {
        if (!usuario) {
            navegar("/login");
            return;
        }
        setEnviando(true);
        try {
            await api({
                method: ativo ? "delete" : "post",
                url: `/api/conteudos/${conteudo.id}/${caminho}`,
            });
            await aoMudar();
        } catch (e) {
            alert(mensagemDeErro(e));
        } finally {
            setEnviando(false);
        }
    }

    return (
        <article className="cartao cartao-conteudo">
            {/* capa: a foto, ou a cor do tipo quando não há foto ou ela não carrega */}
            <Link
                to={`/biblioteca/${conteudo.id}`}
                className={"cartao-capa capa-" + conteudo.tipo}
                tabIndex={-1}
                aria-hidden="true"
            >
                {conteudo.imagem_url && !imagemQuebrou && (
                    <img
                        src={conteudo.imagem_url}
                        alt=""
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() => setImagemQuebrou(true)}
                    />
                )}
            </Link>

            <div className="cartao-corpo">
                <div className="tags">
                    {conteudo.tipo === "video" ? "Vídeo" : conteudo.tipo} {conteudo.temas.map((t) => `#${t}`).join(" ")}
                </div>
                <h3>
                    <Link to={`/biblioteca/${conteudo.id}`}>{conteudo.titulo}</Link>
                </h3>
                {conteudo.autor && <p className="suave">Por {conteudo.autor}</p>}
                <div className="linha">
                    <button
                        type="button"
                        disabled={ocupado || enviando}
                        aria-pressed={conteudo.curtiu}
                        className={"chip" + (conteudo.curtiu ? " ativo" : "")}
                        onClick={() => alternar("curtida", conteudo.curtiu)}
                    >
                        <Heart size={17} fill={conteudo.curtiu ? "currentColor" : "none"} aria-hidden="true" />
                        Curtir ({conteudo.curtidas})
                    </button>
                    <button
                        type="button"
                        disabled={ocupado || enviando}
                        aria-pressed={conteudo.salvou}
                        className={"chip" + (conteudo.salvou ? " ativo" : "")}
                        onClick={() => alternar("salvo", conteudo.salvou)}
                    >
                        <Bookmark size={17} fill={conteudo.salvou ? "currentColor" : "none"} aria-hidden="true" />
                        {conteudo.salvou ? "Remover dos salvos" : "Salvar"}
                    </button>
                </div>
            </div>
        </article>
    );
}