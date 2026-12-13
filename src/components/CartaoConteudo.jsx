import { Link } from "react-router-dom";
import api, { mensagemDeErro } from "../api.js";
import { useAuth } from "../AuthContext.jsx";

// Um conteúdo da Biblioteca, com os botões de curtir e salvar.
export default function CartaoConteudo({ conteudo, aoMudar }) {
    const { usuario } = useAuth();
    
    async function alternar(caminho, ativo) {
        if (!usuario) {
            window.location.href = "/login";
            return;
        }
        try {
            await api({
                method: ativo ? "delete" : "post",
                url: `/api/conteudos/${conteudo.id}/${caminho}`,
            });
            aoMudar();
        } catch (e) {
            alert(mensagemDeErro(e));
        }
    }

    return (
        <article className="cartao">
            <div className="tags">
                {conteudo.tipo} {conteudo.temas.map((t) => `#${t}`).join(" ")}
            </div>
            <h3>
                <Link to={`/biblioteca/${conteudo.id}`}>{conteudo.titulo}</Link>
            </h3>
            {conteudo.autor && <p className="suave">Por {conteudo.autor}</p>}
            <div className="linha">
                <button
                    type="button"
                    className={"chip" + (conteudo.curtiu ? " ativo" : "")}
                    onClick={() => alternar("curtida", conteudo.curtiu)}
                >
                    Curtir ({conteudo.curtidas})
                </button>
                <button
                    type="button"
                    className={"chip" + (conteudo.salvou ? " ativo" : "")}
                    onClick={() => alternar("salvo", conteudo.salvou)}
                >
                    Salvar
                </button>
            </div>
        </article>
    );
}
