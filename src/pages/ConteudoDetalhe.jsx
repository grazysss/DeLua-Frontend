import { useEffect, useState } from "react";
import { ArrowLeft, BookOpen, ExternalLink, FileText, PlayCircle } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api, { mensagemDeErro } from "../api.js";
import { useAuth } from "../AuthContext.jsx";

const NOMES_TIPO = { artigo: "Artigo", livro: "Livro", video: "Vídeo" };
const TEXTO_BOTAO = { artigo: "Ler o artigo", livro: "Ver o livro", video: "Assistir ao vídeo" };
const ICONE_TIPO = { artigo: FileText, livro: BookOpen, video: PlayCircle };

export default function ConteudoDetalhe() {
    const { id } = useParams();
    const [conteudo, setConteudo] = useState(null);
    const [erro, setErro] = useState("");
    const [imagemQuebrou, setImagemQuebrou] = useState(false);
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
            <main className="detalhe">
                <p className="erro">{erro}</p>
                <Link className="detalhe-voltar" to="/biblioteca">
                    <ArrowLeft size={18} aria-hidden="true" /> Voltar à Biblioteca
                </Link>
            </main>
        );
    if (!conteudo)
        return (
            <main className="detalhe">
                <p className="suave">Carregando...</p>
            </main>
        );

    const temFoto = conteudo.imagem_url && !imagemQuebrou;
    const Icone = ICONE_TIPO[conteudo.tipo] || FileText;

    // uma quebra de linha vira espaço; uma linha em branco separa parágrafos
    let paragrafos = (conteudo.descricao || "")
        .split(/\n\s*\n/)
        .map((p) => p.replace(/\s*\n\s*/g, " ").trim())
        .filter(Boolean);

    // texto grande sem parágrafos: separa a cada 3 frases para ficar fácil de ler
    if (paragrafos.length === 1 && paragrafos[0].length > 400) {
        const frases = paragrafos[0].split(/(?<=[.!?])\s+(?=[A-ZÁÉÍÓÚÂÊÔÃÕÇ“"])/);
        paragrafos = [];
        for (let i = 0; i < frases.length; i += 3) {
            paragrafos.push(frases.slice(i, i + 3).join(" "));
        }
    }

    return (
        <main className="detalhe">
            <Link className="detalhe-voltar" to="/biblioteca">
                <ArrowLeft size={18} aria-hidden="true" /> Voltar à Biblioteca
            </Link>

            <article className="detalhe-cartao">
                <div className={"detalhe-capa capa-" + conteudo.tipo}>
                    {temFoto ? (
                        <img
                            src={conteudo.imagem_url}
                            alt={"Capa de " + conteudo.titulo}
                            referrerPolicy="no-referrer"
                            onError={() => setImagemQuebrou(true)}
                        />
                    ) : (
                        <Icone size={64} aria-hidden="true" />
                    )}
                </div>

                <div className="detalhe-info">
                    <p className="detalhe-tags">
                        <span className="detalhe-tipo">{NOMES_TIPO[conteudo.tipo] || conteudo.tipo}</span>
                        {conteudo.temas.map((t) => (
                            <span key={t}>#{t}</span>
                        ))}
                    </p>

                    <h1>{conteudo.titulo}</h1>

                    <p className="detalhe-autor">
                        {conteudo.autor && <>Por {conteudo.autor}</>}
                        {conteudo.autor && conteudo.ano_publicacao && " · "}
                        {conteudo.ano_publicacao}
                    </p>

                    {conteudo.url_externo && (
                        <a
                            className="botao detalhe-abrir"
                            href={conteudo.url_externo}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            {TEXTO_BOTAO[conteudo.tipo] || "Abrir o material"}
                            <ExternalLink size={18} aria-hidden="true" />
                        </a>
                    )}
                </div>
            </article>

            {paragrafos.length > 0 && (
                <section className="detalhe-descricao">
                    <h2>Sobre este conteúdo</h2>
                    {paragrafos.map((p, i) => (
                        <p key={i}>{p}</p>
                    ))}
                </section>
            )}

            {usuario?.perfil === "admin" && (
                <div className="linha detalhe-admin">
                    <Link className="botao" to={`/admin/conteudos/${conteudo.id}/editar`}>
                        Editar
                    </Link>
                    <button type="button" className="botao botao-contorno" onClick={excluir}>
                        Excluir
                    </button>
                </div>
            )}
        </main>
    );
}