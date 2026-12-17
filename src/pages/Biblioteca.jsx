import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import api, { mensagemDeErro } from "../api.js";
import CartaoConteudo from "../components/CartaoConteudo.jsx";

const TIPOS = [
    ["", "Tudo"],
    ["artigo", "Artigos"],
    ["livro", "Livros"],
    ["video", "Vídeos"],
];

const TEMAS = [
    "raça",
    "classe",
    "gênero",
    "geração",
    "comportamento",
    "relacionamento",
];

export default function Biblioteca() {
    const [tipo, setTipo] = useState("");
    const [searchParams] = useSearchParams();
    const [tema, setTema] = useState(searchParams.get("tema") || "");
    const [busca, setBusca] = useState("");
    const [buscaAtual, setBuscaAtual] = useState("");
    const [conteudos, setConteudos] = useState([]);
    const [erro, setErro] = useState("");

    // espera 300 ms depois de a pessoa parar de digitar antes de buscar
    useEffect(() => {
        const espera = setTimeout(() => setBuscaAtual(busca.trim()), 300);
        return () => clearTimeout(espera);
    }, [busca]);
    const carregar = useCallback(async () => {
        try {
            const { data } = await api.get("/api/conteudos", {
                params: { tipo, tema, busca: buscaAtual },
            });
            setConteudos(data);
            setErro("");
        } catch (e) {
            setErro(mensagemDeErro(e));
        }
    }, [tipo, tema, buscaAtual]);
    useEffect(() => {
        carregar();
    }, [carregar]);

    return (
        <main>
            <h1>Biblioteca</h1>
            <label htmlFor="busca">
                Buscar por título, assunto ou palavra chave
            </label>
            <input
                id="busca"
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
            />
            <div className="linha" style={{ margin: "12px 0" }}>
                {TIPOS.map(([valor, rotulo]) => (
                    <button
                        key={valor}
                        type="button"
                        className={"chip" + (tipo === valor ? " ativo" : "")}
                        onClick={() => setTipo(valor)}
                    >
                        {rotulo}
                    </button>
                ))}
            </div>
            <div className="linha" style={{ marginBottom: 16 }}>
                {TEMAS.map((t) => (
                    <button
                        key={t}
                        type="button"
                        className={"chip" + (tema === t ? " ativo" : "")}
                        onClick={() => setTema(tema === t ? "" : t)}
                    >
                        {t.charAt(0).toUpperCase() + t.slice(1)}
                    </button>
                ))}
            </div>
            {erro && <p className="erro">{erro}</p>}
            {!erro && conteudos.length === 0 && (
                <p className="suave">Nenhum conteúdo encontrado.</p>
            )}
            {conteudos.map((c) => (
                <CartaoConteudo key={c.id} conteudo={c} aoMudar={carregar} />
            ))}
        </main>
    );
}
