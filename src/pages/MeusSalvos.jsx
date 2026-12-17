import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Bookmark, Search } from "lucide-react";
import api, { mensagemDeErro } from "../api.js";
import CartaoConteudo from "../components/CartaoConteudo.jsx";

// Busca com ou sem acentos
function normalizar(texto) {
    return texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

export default function MeusSalvos() {
    const [conteudos, setConteudos] = useState([]);
    const [erro, setErro] = useState("");
    const [carregando, setCarregando] = useState(true);
    const [busca, setBusca] = useState("");
    const [tipo, setTipo] = useState("");

    const carregar = useCallback(async () => {
        setErro("");
        setCarregando(true);
        try {
            const { data } = await api.get("/api/salvos");
            setConteudos(data);
        } catch (e) {
            setErro(mensagemDeErro(e));
        } finally {
            setCarregando(false);
        }
    }, []);

    useEffect(() => {
        carregar();
    }, [carregar]);

    function limparFiltros() {
        setBusca("");
        setTipo("");
    }

    const tipos = [""];
    for (const c of conteudos) {
        if (!tipos.includes(c.tipo)) tipos.push(c.tipo);
    }

    // Volta para Todos se o último conteúdo do tipo escolhido foi removido.
    const tipoAtual = tipos.includes(tipo) ? tipo : "";
    const pesquisa = normalizar(busca.trim());
    const filtrados = conteudos.filter((c) => {
        if (tipoAtual && c.tipo !== tipoAtual) return false;
        const texto = [c.titulo, c.autor, ...c.temas].join(" ");
        return normalizar(texto).includes(pesquisa);
    });

    return (
        <main className="salvos">
            <header>
                <Bookmark size={32} fill="currentColor" aria-hidden="true" />
                <h1>Meus salvos</h1>
            </header>

            {erro && (
                <div role="alert">
                    <p className="erro">{erro}</p>
                    <button className="botao" onClick={carregar}>Tentar novamente</button>
                </div>
            )}

            {carregando && !conteudos.length && <p role="status">Carregando seus salvos...</p>}

            {!carregando && !erro && conteudos.length === 0 && (
                <section className="cartao">
                    <h2>Você ainda não salvou nada</h2>
                    <p>Na Biblioteca, toque em “Salvar” para guardar um conteúdo aqui.</p>
                    <Link className="botao" to="/biblioteca">Explorar biblioteca</Link>
                </section>
            )}

            {conteudos.length > 0 && (
                <>
                    <div className="salvos-busca">
                        <Search size={20} aria-hidden="true" />
                        <input
                            type="search"
                            aria-label="Buscar nos salvos"
                            placeholder="Buscar por título, autor ou tema"
                            value={busca}
                            onChange={(e) => setBusca(e.target.value)}
                        />
                    </div>

                    <div className="linha">
                        {tipos.map((t) => (
                            <button
                                key={t}
                                className={"chip" + (tipoAtual === t ? " ativo" : "")}
                                aria-pressed={tipoAtual === t}
                                onClick={() => setTipo(t)}
                            >
                                {t === "video" ? "Vídeo" : t || "Todos"}
                            </button>
                        ))}
                    </div>

                    <p className="suave" role="status">
                        {filtrados.length} {filtrados.length === 1 ? "conteúdo" : "conteúdos"}
                    </p>

                    {filtrados.length === 0 && (
                        <section className="cartao">
                            <h2>Nenhum resultado para essa busca</h2>
                            <button className="botao" onClick={limparFiltros}>Limpar filtros</button>
                        </section>
                    )}
                </>
            )}

            <div className="salvos-lista">
                {filtrados.map((c) => (
                    <CartaoConteudo key={c.id} conteudo={c} aoMudar={carregar} ocupado={carregando} />
                ))}
            </div>
        </main>
    );
}
