import { useCallback, useEffect, useState } from "react";
import api, { mensagemDeErro } from "../api.js";

export default function MitoVerdade() {
    const [afirmacao, setAfirmacao] = useState(null);
    const [resultado, setResultado] = useState(null);
    const [erro, setErro] = useState("");

    const proxima = useCallback(async () => {
        setResultado(null);
        try {
            const { data } = await api.get("/api/afirmacoes/sorteada");
            setAfirmacao(data);
            setErro("");
        } catch (e) {
            setAfirmacao(null);
            setErro(mensagemDeErro(e));
        }
    }, []);

    useEffect(() => {
        proxima();
    }, [proxima]);

    async function responder(escolheuVerdade) {
        try {
            const { data } = await api.post(
                `/api/afirmacoes/${afirmacao.id}/resposta`,
                { escolheu_verdade: escolheuVerdade },
            );
            setResultado(data);
        } catch (e) {
            setErro(mensagemDeErro(e));
        }
    }

    return (
        <main>
            <h1>Mito ou Verdade</h1>
            {erro && <p className="erro">{erro}</p>}
            {afirmacao && !resultado && (
                <section className="cartao">
                    <p className="tags">#{afirmacao.tema}</p>
                    <h2>{afirmacao.enunciado}</h2>
                    <div className="linha">
                        <button
                            type="button"
                            className="botao"
                            onClick={() => responder(false)}
                        >
                            Mito
                        </button>
                        <button
                            type="button"
                            className="botao"
                            onClick={() => responder(true)}
                        >
                            Verdade
                        </button>
                    </div>
                </section>
            )}
            {resultado && (
                <section className="cartao">
                    <h2>
                        {resultado.acertou
                            ? "Você acertou!"
                            : "Não foi dessa vez."}
                    </h2>
                    <p>
                        A afirmação é{" "}
                        <strong>
                            {resultado.eh_verdade ? "verdade" : "mito"}
                        </strong>
                        .
                    </p>
                    <p>{resultado.explicacao}</p>
                    <h3>Fontes</h3>
                    <ul>
                        {resultado.fontes.map((f) => (
                            <li key={f.titulo}>
                                {f.url ? (
                                    <a
                                        href={f.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        {f.titulo}
                                    </a>
                                ) : (
                                    f.titulo
                                )}
                                {f.instituicao ? `, ${f.instituicao}` : ""}
                                {f.ano ? ` (${f.ano})` : ""}
                            </li>
                        ))}
                    </ul>
                    <button type="button" className="botao" onClick={proxima}>
                        Próxima afirmação
                    </button>
                </section>
            )}
        </main>
    );
}
