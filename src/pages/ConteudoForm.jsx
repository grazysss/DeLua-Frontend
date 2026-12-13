import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api, { mensagemDeErro } from "../api.js";
import Campo from "../components/Campo.jsx";

const vazio = {
    tipo: "artigo",
    titulo: "",
    descricao: "",
    autor: "",
    url_externo: "",
    temas: "",
    palavras_chave: "",
};

// Serve para cadastrar (/admin/conteudos/novo) e editar (/admin/conteudos/:id/editar).
export default function ConteudoForm() {
    const { id } = useParams();
    const [campos, setCampos] = useState(vazio);
    const [erro, setErro] = useState("");
    const navegar = useNavigate();
    
    useEffect(() => {
        if (!id) return;
        api.get(`/api/conteudos/${id}`).then(({ data }) =>
            setCampos({
                ...vazio,
                ...data,
                descricao: data.descricao ?? "",
                autor: data.autor ?? "",
                url_externo: data.url_externo ?? "",
                temas: data.temas.join(", "),
                palavras_chave: "",
            }),
        );
    }, [id]);

    const mudar = (e) =>
        setCampos({ ...campos, [e.target.name]: e.target.value });
    const lista = (texto) =>
        texto
            .split(",")
            .map((x) => x.trim())
            .filter(Boolean);

    async function enviar(evento) {
        evento.preventDefault();
        setErro("");
        const corpo = {
            tipo: campos.tipo,
            titulo: campos.titulo,
            descricao: campos.descricao || null,
            autor: campos.autor || null,
            url_externo: campos.url_externo || null,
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
        }
    }
    
    return (
        <main>
            <h1>{id ? "Editar conteúdo" : "Novo conteúdo"}</h1>
            <form onSubmit={enviar}>
                <label htmlFor="tipo">Tipo</label>
                <select
                    id="tipo"
                    name="tipo"
                    value={campos.tipo}
                    onChange={mudar}
                >
                    <option value="artigo">Artigo</option>
                    <option value="livro">Livro</option>
                    <option value="video">Vídeo</option>
                </select>
                <Campo
                    rotulo="Título"
                    nome="titulo"
                    valor={campos.titulo}
                    aoMudar={mudar}
                />
                <label htmlFor="descricao">Descrição</label>
                <textarea
                    id="descricao"
                    name="descricao"
                    rows="4"
                    value={campos.descricao}
                    onChange={mudar}
                />
                <Campo
                    rotulo="Autor"
                    nome="autor"
                    valor={campos.autor}
                    aoMudar={mudar}
                    required={false}
                />
                <Campo
                    rotulo="Link do material"
                    nome="url_externo"
                    valor={campos.url_externo}
                    aoMudar={mudar}
                    type="url"
                    required={false}
                />
                <Campo
                    rotulo="Temas (separados por vírgula)"
                    nome="temas"
                    valor={campos.temas}
                    aoMudar={mudar}
                    required={false}
                    placeholder="gênero, raça"
                />
                <Campo
                    rotulo="Palavras-chave (separadas por vírgula)"
                    nome="palavras_chave"
                    valor={campos.palavras_chave}
                    aoMudar={mudar}
                    required={false}
                />
                <p className="erro" role="alert">
                    {erro}
                </p>
                <button className="botao" type="submit">
                    Salvar
                </button>
            </form>
        </main>
    );
}
