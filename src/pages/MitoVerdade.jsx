import { useCallback, useEffect, useState } from "react";
import api, { mensagemDeErro } from "../api.js";

export default function MitoVerdade() {
    const [afirmacao, setAfirmacao] = useState(null);
    const [resultado, setResultado] = useState(null);
    const [erro, setErro] = useState("");
    const [enviando, setEnviando] = useState(false);
    const [acertos, setAcertos] = useState(0);
    const [total, setTotal] = useState(0);

    const proxima = useCallback(async () => {
        setErro("");
        setAfirmacao(null);
        setResultado(null);
        try {
            const { data } = await api.get("/api/afirmacoes/sorteada");
            setAfirmacao(data);
        } catch (e) {
            setErro(mensagemDeErro(e));
        }
    }, []);

    useEffect(() => {
        proxima();
    }, [proxima]);

    async function responder(escolheuVerdade) {
        if (enviando || resultado) return;
        setEnviando(true);
        setErro("");
        try {
            const { data } = await api.post(
                `/api/afirmacoes/${afirmacao.id}/resposta`,
                { escolheu_verdade: escolheuVerdade }
            );
            setResultado(data);

            // Só conta a resposta depois que a API confirmar.
            setTotal(total + 1);
            if (data.acertou) setAcertos(acertos + 1);
        } catch (e) {
            setErro(mensagemDeErro(e));
        } finally {
            setEnviando(false);
        }
    }

    return (
        <main className="mito">
            <header className="mito-banner">
                <div>
                    <h1>Mito ou Verdade?</h1>
                    <p>Leia a afirmação e escolha se é mito ou verdade.</p>
                    <div className="lua" aria-hidden="true" />
                </div>
            </header>

            <section className="cartao" aria-live="polite">
                {!afirmacao && !erro && <p>Buscando uma afirmação...</p>}
                {erro && <p className="erro">{erro}</p>}
                {erro && !afirmacao && (
                    <button className="botao" onClick={proxima}>Tentar novamente</button>
                )}

                {afirmacao && (
                    <>
                        <div className="linha mito-info">
                            <span className="tema">#{afirmacao.tema}</span>
                            <span><span aria-hidden="true">★</span> Acertos: {acertos} de {total}</span>
                        </div>
                        <h2>{afirmacao.enunciado}</h2>
                    </>
                )}

                {afirmacao && !resultado && (
                    <div className="linha mito-opcoes">
                        <button className="botao" disabled={enviando} onClick={() => responder(false)}>
                            <span aria-hidden="true">×</span> Mito
                        </button>
                        <button className="botao" disabled={enviando} onClick={() => responder(true)}>
                            <span aria-hidden="true">✓</span> Verdade
                        </button>
                    </div>
                )}

                {resultado && (
                    <div className="mito-resultado">
                        <h3 className={resultado.acertou ? "ok" : "erro"}>
                            {resultado.acertou ? "Você acertou!" : "Não foi dessa vez."}
                        </h3>
                        <p>A afirmação é <strong>{resultado.eh_verdade ? "verdade" : "mito"}</strong>.</p>
                        <p>{resultado.explicacao}</p>
                        <h4>Fontes</h4>
                        {resultado.fontes.length === 0 && <p>Nenhuma fonte cadastrada.</p>}
                        <ul>
                            {resultado.fontes.map((fonte) => (
                                <li key={fonte.url || fonte.titulo}>
                                    {fonte.url ? (
                                        <a href={fonte.url} target="_blank" rel="noopener noreferrer">
                                            {fonte.titulo}
                                        </a>
                                    ) : fonte.titulo}
                                    {fonte.instituicao && `, ${fonte.instituicao}`}
                                    {fonte.ano && ` (${fonte.ano})`}
                                </li>
                            ))}
                        </ul>
                        <button className="botao" onClick={proxima}>Próxima afirmação</button>
                    </div>
                )}
            </section>
        </main>
    );
}
