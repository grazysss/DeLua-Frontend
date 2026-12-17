import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api, { mensagemDeErro } from "../api.js";

const vazio = {
    tipo: "artigo",
    titulo: "",
    descricao: "",
    autor: "",
    url_externo: "",
    imagem_url: "",
    ano_publicacao: "",
    destaque: false,
    temas: "",
    palavras_chave: "",
};

// Serve para cadastrar (/admin/conteudos/novo) e editar (/admin/conteudos/:id/editar).
export default function ConteudoForm() {
    const { id } = useParams();
    const [campos, setCampos] = useState(vazio);
    const [erro, setErro] = useState("");
    const [salvando, setSalvando] = useState(false);
    const navegar = useNavigate();

    useEffect(() => {
        if (!id) return;
        api.get(`/api/conteudos/${id}`)
            .then(({ data }) =>
                setCampos({
                    ...vazio,
                    tipo: data.tipo,
                    titulo: data.titulo ?? "",
                    descricao: data.descricao ?? "",
                    autor: data.autor ?? "",
                    url_externo: data.url_externo ?? "",
                    imagem_url: data.imagem_url ?? "",
                    ano_publicacao: data.ano_publicacao ?? "",
                    destaque: Boolean(data.destaque),
                    temas: (data.temas ?? []).join(", "),
                    palavras_chave: "",
                }),
            )
            .catch((e) => setErro(mensagemDeErro(e)));
    }, [id]);

    // checkbox usa "checked"; os outros campos usam "value"
    const mudar = (e) => {
        const { name, type, value, checked } = e.target;
        setCampos({ ...campos, [name]: type === "checkbox" ? checked : value });
    };

    const lista = (texto) =>
        texto
            .split(",")
            .map((x) => x.trim())
            .filter(Boolean);

    async function enviar(evento) {
        evento.preventDefault();
        setErro("");
        setSalvando(true);
        // o PUT troca o registro inteiro: todos os campos vão juntos, senão os que faltarem são apagados
        const corpo = {
            tipo: campos.tipo,
            titulo: campos.titulo,
            descricao: campos.descricao || null,
            autor: campos.autor || null,
            url_externo: campos.url_externo || null,
            imagem_url: campos.imagem_url || null,
            ano_publicacao: campos.ano_publicacao ? Number(campos.ano_publicacao) : null,
            destaque: campos.destaque,
            temas: lista(campos.temas),
            palavras_chave: lista(campos.palavras_chave),
        };
        try {
            const { data } = id
                ? await api.put(`/api/conteudos/${id}`, corpo)
                : await api.post("/api/conteudos", corpo);
            navegar(`/biblioteca/${data.id}`);
        } catch (e) {
            setErro(mensagemDeErro(e));
        } finally {
            setSalvando(false);
        }
    }

    return (
        <main className="form-conteudo">
            <div className="form-conteudo-banner">
                <div className="form-conteudo-banner-conteudo">
                    <h1>{id ? "Editar conteúdo" : "Novo conteúdo"}</h1>
                    <p>
                        {id
                            ? "Altere as informações e salve para atualizar a Biblioteca."
                            : "Cadastre um artigo, livro ou vídeo na Biblioteca."}
                    </p>
                </div>
            </div>

            <div className="form-conteudo-corpo">
                <form onSubmit={enviar} className="form-conteudo-cartao">
                    <div>
                        <label htmlFor="tipo">Tipo</label>
                        <select id="tipo" name="tipo" value={campos.tipo} onChange={mudar}>
                            <option value="artigo">Artigo</option>
                            <option value="livro">Livro</option>
                            <option value="video">Vídeo</option>
                        </select>
                    </div>

                    <div>
                        <label htmlFor="ano_publicacao">Ano de publicação</label>
                        <input
                            id="ano_publicacao"
                            name="ano_publicacao"
                            type="number"
                            min="1500"
                            max="2100"
                            placeholder="Ex.: 2017"
                            value={campos.ano_publicacao}
                            onChange={mudar}
                        />
                    </div>

                    <div className="form-conteudo-inteiro">
                        <label htmlFor="titulo">Título</label>
                        <input
                            id="titulo"
                            name="titulo"
                            maxLength={200}
                            value={campos.titulo}
                            onChange={mudar}
                            required
                        />
                    </div>

                    <div className="form-conteudo-inteiro">
                        <label htmlFor="descricao">Descrição</label>
                        <textarea
                            id="descricao"
                            name="descricao"
                            rows="7"
                            value={campos.descricao}
                            onChange={mudar}
                        />
                        <p className="form-conteudo-dica">
                            A primeira frase aparece como resumo no cartão. Deixe uma linha em branco
                            entre os parágrafos.
                        </p>
                    </div>

                    <div>
                        <label htmlFor="autor">Autor</label>
                        <input
                            id="autor"
                            name="autor"
                            maxLength={160}
                            value={campos.autor}
                            onChange={mudar}
                        />
                    </div>

                    <div>
                        <label htmlFor="url_externo">Link do material</label>
                        <input
                            id="url_externo"
                            name="url_externo"
                            type="url"
                            maxLength={300}
                            placeholder="https://..."
                            value={campos.url_externo}
                            onChange={mudar}
                        />
                    </div>

                    <div className="form-conteudo-inteiro">
                        <label htmlFor="imagem_url">Link da imagem de capa</label>
                        <input
                            id="imagem_url"
                            name="imagem_url"
                            maxLength={300}
                            placeholder="https://... ou /img/capas/nome.jpg"
                            value={campos.imagem_url}
                            onChange={mudar}
                        />
                    </div>

                    <div>
                        <label htmlFor="temas">Temas</label>
                        <input
                            id="temas"
                            name="temas"
                            placeholder="gênero, raça"
                            value={campos.temas}
                            onChange={mudar}
                        />
                        <p className="form-conteudo-dica">Separe por vírgula. Use temas já cadastrados.</p>
                    </div>

                    <div>
                        <label htmlFor="palavras_chave">Palavras-chave</label>
                        <input
                            id="palavras_chave"
                            name="palavras_chave"
                            placeholder="feminismo, trabalho"
                            value={campos.palavras_chave}
                            onChange={mudar}
                        />
                        <p className="form-conteudo-dica">
                            Separe por vírgula.{id && " Na edição, digite as palavras-chave de novo."}
                        </p>
                    </div>

                    <label className="form-conteudo-marcar form-conteudo-inteiro">
                        <input
                            type="checkbox"
                            name="destaque"
                            checked={campos.destaque}
                            onChange={mudar}
                        />
                        Mostrar em destaque na página inicial
                    </label>

                    {erro && (
                        <p className="erro form-conteudo-inteiro" role="alert">
                            {erro}
                        </p>
                    )}

                    <div className="form-conteudo-botoes form-conteudo-inteiro">
                        <button className="botao" type="submit" disabled={salvando}>
                            {salvando ? "Salvando..." : "Salvar"}
                        </button>
                        <button type="button" className="form-conteudo-cancelar" onClick={() => navegar(-1)}>
                            Cancelar
                        </button>
                    </div>
                </form>
            </div>
        </main>
    );
}