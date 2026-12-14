import { useEffect, useState } from "react";
import api, { mensagemDeErro } from "../api.js";

export default function OndeBuscarAjuda() {
    const [situacoes, setSituacoes] = useState([]);
    const [servicos, setServicos] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState("");

    useEffect(() => {
        async function carregarDados() {
            try {
                const [respostasituacoes, respostaservicos] = await Promise.all(
                    [
                        api.get("/api/ajuda/situacoes"),
                        api.get("/api/ajuda/servicos"),
                    ],
                );
                setSituacoes(respostasituacoes.data);
                setServicos(respostaservicos.data);
            } catch (erroRecebido) {
                setErro(mensagemDeErro(erroRecebido));
            } finally {
                setCarregando(false);
            }
        }
        carregarDados();
    }, []);

    if (carregando) {
        return (
            <main>
                <p>Carregando...</p>
            </main>
        );
    }

    if (erro) {
        return (
            <main>
                <p>{erro}</p>
            </main>
        );
    }

    return (
        <main>
            <h1>Onde Buscar Ajuda?</h1>
            <p>Situações encontradas: {situacoes.length}</p>
            <p>Servicos encontrados: {servicos.length}</p>

            <section>
                <h2>Em situação de risco?</h2>
                {numerosEmergencia.map((n) => (
                    <article key={n.numero}>
                        <h3>{n.numero}</h3>
                        <p>{n.nome}</p>
                    </article>
                ))}
            </section>

            <section>
                <h2>Situações que precisam de atenção</h2>
                <p>
                    Conheça algumas situações, entenda seus direitos e encontre
                    orientações para buscar apoio.
                </p>

                {situacoes.map((situacao) => (
                    <article key={situacao.id}>
                        <header>
                            <h2>{situacao.titulo}</h2>
                        </header>

                        <section>
                            <h3>Orientações</h3>
                            <p>{situacao.orientacao}</p>
                        </section>

                        <section>
                            <h3>Onde encontrar apoio?</h3>

                            {situacao.servicos.length > 0 ? (
                                <ul>
                                    {situacao.servicos.map((servico) => (
                                        <li key={servico}>{servico}</li>
                                    ))}
                                </ul>
                            ) : (
                                <p>Não há serviços disponíveis ainda.</p>
                            )}
                        </section>
                    </article>
                ))}
            </section>
        </main>
    );
}

const numerosEmergencia = [
    {
        numero: "180",
        nome: "Central de Atendimento à Mulher",
    },
    {
        numero: "190",
        nome: "Polícia Militar",
    },
    {
        numero: "192",
        nome: "SAMU",
    },
    {
        numero: "197",
        nome: "Polícia Civil",
    },
    {
        numero: "188",
        nome: "CVV",
    },
];