import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api, { mensagemDeErro } from "../api.js";

// 2024 teve 366 dias (ano bissexto): usado para transformar totais do ano em "por dia".
const DIAS_NO_ANO = 366;

// A frase de conclusão de cada comparação e o grupo que fica em destaque.
// Sem "destaque", fica em destaque o grupo com o maior número.
// (Textos sugeridos: passar pela revisão da equipe.)
const MENSAGENS = {
    "Taxa de participação no mercado de trabalho": {
        titulo: "Mulheres participam menos do mercado de trabalho",
        destaque: "Mulheres, Brasil",
    },
    "Rendimento habitual médio mensal": {
        titulo: "Mulheres ganham menos que homens",
        destaque: "Mulheres",
    },
    "Subutilização da força de trabalho": {
        titulo: "Mulheres negras são as mais deixadas de fora do trabalho",
    },
    "Ocupação em tempo parcial": {
        titulo: "Mulheres negras são as que mais trabalham em tempo parcial",
    },
    "Mulheres ocupadas com carteira assinada": {
        titulo: "Menos mulheres negras têm carteira assinada",
        destaque: "Mulheres negras",
    },
    "Trabalho doméstico remunerado": {
        titulo: "Mulheres negras estão mais no trabalho doméstico remunerado",
    },
    "Horas semanais de trabalho doméstico e de cuidados": {
        titulo: "Mulheres, principalmente as negras, dedicam mais horas aos cuidados",
    },
    "Realização de trabalho doméstico não remunerado": {
        titulo: "Quase todas as mulheres fazem trabalho doméstico sem receber",
    },
};

// Indicadores de violência que viram "por dia".
const VIOLENCIA_POR_DIA = [
    ["Registros de stalking contra mulheres", "registros de perseguição (stalking)"],
    ["Registros de violência psicológica contra mulheres", "registros de violência psicológica"],
    ["Tentativas de feminicídio", "tentativas de feminicídio"],
    ["Vítimas de feminicídio", "feminicídios"],
];

const numero = (v, casas = 1) => Number(v).toLocaleString("pt-BR", { maximumFractionDigits: casas });

// Mostra um valor com a unidade do indicador.
function formatar(valor, unidade) {
    if (unidade === "%") return `${numero(valor)}%`;
    if (unidade === "R$") return `R$ ${numero(valor, 0)}`;
    if (unidade === "horas/semana") return `${numero(valor)} h`;
    return numero(valor, 0);
}

// "Ipea · 2024", com link quando houver.
function Fonte({ indicador }) {
    const anos = [...new Set(indicador.valores.map((v) => v.ano))].join(", ");
    const nome = indicador.instituicao || indicador.fonte;
    return (
        <p className="dados-fonte">
            Fonte:{" "}
            {indicador.fonte_url ? (
                <a href={indicador.fonte_url} target="_blank" rel="noopener noreferrer">
                    {nome}
                </a>
            ) : (
                nome
            )}
            {anos && ` · ${anos}`}
        </p>
    );
}

export default function DadosSociais() {
    const [indicadores, setIndicadores] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState("");

    useEffect(() => {
        async function carregar() {
            try {
                // a lista traz os indicadores; o detalhe de cada um traz os valores por ano e recorte
                const { data: lista } = await api.get("/api/indicadores");
                const completos = await Promise.all(
                    lista.map((i) => api.get(`/api/indicadores/${i.id}`).then((r) => r.data))
                );
                setIndicadores(completos);
            } catch (e) {
                setErro(mensagemDeErro(e));
            } finally {
                setCarregando(false);
            }
        }
        carregar();
    }, []);

    const porNome = (nome) => indicadores.find((i) => i.nome === nome);
    const valorDe = (nome, recorte) => {
        const ind = porNome(nome);
        if (!ind) return null;
        const v = recorte ? ind.valores.find((x) => x.recorte === recorte) : ind.valores[0];
        return v ? Number(v.valor) : null;
    };
    const instituicaoDe = (nome) => porNome(nome)?.instituicao || porNome(nome)?.fonte || "";

    // ---- 1. destaques: a conclusão primeiro (cada um só aparece se os dados existirem) ----
    const destaques = [];
    const feminicidios = valorDe("Vítimas de feminicídio");
    if (feminicidios) {
        destaques.push({
            numero: `${Math.round(feminicidios / DIAS_NO_ANO)} por dia`,
            texto: "mulheres foram vítimas de feminicídio em 2024",
            detalhe: `${numero(feminicidios, 0)} no ano · ${instituicaoDe("Vítimas de feminicídio")}`,
        });
    }
    const rendaM = valorDe("Rendimento habitual médio mensal", "Mulheres");
    const rendaH = valorDe("Rendimento habitual médio mensal", "Homens");
    if (rendaM && rendaH) {
        destaques.push({
            numero: `${Math.round(((rendaH - rendaM) / rendaH) * 100)}% menos`,
            texto: "é quanto as mulheres ganham em relação aos homens",
            detalhe: `${formatar(rendaM, "R$")} contra ${formatar(rendaH, "R$")} · ${instituicaoDe("Rendimento habitual médio mensal")}`,
        });
    }
    const horasM = valorDe("Horas semanais de trabalho doméstico e de cuidados", "Mulheres");
    const horasH = valorDe("Horas semanais de trabalho doméstico e de cuidados", "Homens");
    if (horasM && horasH) {
        const vezes = horasM / horasH;
        destaques.push({
            numero: vezes >= 1.95 ? "O dobro" : vezes >= 1.7 ? "Quase o dobro" : `${numero(vezes)} vezes`,
            texto: "de horas em trabalho doméstico e de cuidados para as mulheres",
            detalhe: `${numero(horasM)} h contra ${numero(horasH)} h por semana · ${instituicaoDe("Horas semanais de trabalho doméstico e de cuidados")}`,
        });
    }
    const negras = valorDe("Mulheres negras entre as vítimas de feminicídio");
    if (negras) {
        destaques.push({
            numero: `${Math.round(negras / 10)} em cada 10`,
            texto: "vítimas de feminicídio eram mulheres negras",
            detalhe: `${numero(negras)}% · ${instituicaoDe("Mulheres negras entre as vítimas de feminicídio")}`,
        });
    }

    // ---- 2. comparações: indicadores com vários grupos ----
    const comparacoes = indicadores.filter((i) => i.valores.length > 1);

    // ---- 3. violência por dia ----
    const violencia = VIOLENCIA_POR_DIA.map(([nome, texto]) => ({ nome, texto, total: valorDe(nome) })).filter(
        (v) => v.total
    );
    const fonteViolencia = violencia.length ? porNome(violencia[0].nome) : null;

    // ---- 4. os outros números (valor único, fora dos destaques e da violência) ----
    const usados = new Set([
        ...VIOLENCIA_POR_DIA.map(([n]) => n),
        "Mulheres negras entre as vítimas de feminicídio",
    ]);
    const outros = indicadores.filter((i) => i.valores.length === 1 && !usados.has(i.nome));

    return (
        <main className="dados">
            <div className="dados-banner">
                <div className="dados-banner-conteudo">
                    <h1>Dados Sociais</h1>
                    <p>Indicadores e estatísticas para entender a realidade de perto.</p>
                </div>
            </div>

            <div className="dados-conteudo">
                {carregando && <p className="suave">Carregando...</p>}
                {erro && <p className="erro">{erro}</p>}
                {!erro && !carregando && indicadores.length === 0 && (
                    <p className="suave">Nenhum indicador cadastrado.</p>
                )}

                {destaques.length > 0 && (
                    <section className="dados-secao">
                        <h2>O que os dados mostram</h2>
                        <div className="dados-destaques">
                            {destaques.map((d) => (
                                <article key={d.texto} className="dados-cartao">
                                    <p className="dados-numero">{d.numero}</p>
                                    <p className="dados-texto">{d.texto}</p>
                                    <p className="dados-fonte">{d.detalhe}</p>
                                </article>
                            ))}
                        </div>
                    </section>
                )}

                {comparacoes.length > 0 && (
                    <section className="dados-secao">
                        <h2>Comparações</h2>
                        <div className="dados-comparacoes">
                            {comparacoes.map((i) => {
                                const msg = MENSAGENS[i.nome] || {};
                                const ordenados = [...i.valores].sort((a, b) => b.valor - a.valor);
                                const maximo = Number(ordenados[0].valor) || 1;
                                const destaque = msg.destaque || ordenados[0].recorte;
                                const anos = [...new Set(i.valores.map((v) => v.ano))].join(", ");
                                return (
                                    <article key={i.id} className="dados-cartao">
                                        <h3>{msg.titulo || i.nome}</h3>
                                        <p className="dados-subtitulo">
                                            {i.nome}, {anos}
                                        </p>
                                        <ul className="dados-barras">
                                            {ordenados.map((v) => {
                                                const ehDestaque = v.recorte === destaque;
                                                return (
                                                    <li key={v.id} className={ehDestaque ? "dados-em-destaque" : ""}>
                                                        <span className="dados-barra-rotulo">{v.recorte || v.ano}</span>
                                                        <div className="dados-barra-fundo" aria-hidden="true">
                                                            <div
                                                                className="dados-barra"
                                                                style={{ width: `${(Number(v.valor) / maximo) * 100}%` }}
                                                            />
                                                        </div>
                                                        <strong className="dados-barra-valor">{formatar(v.valor, i.unidade)}</strong>
                                                    </li>
                                                );
                                            })}
                                        </ul>
                                        <Fonte indicador={i} />
                                    </article>
                                );
                            })}
                        </div>
                    </section>
                )}

                {violencia.length > 0 && (
                    <section className="dados-secao">
                        <h2>A violência no dia a dia</h2>
                        <div className="dados-cartao">
                            <div className="dados-por-dia">
                                {violencia.map((v) => (
                                    <div key={v.nome}>
                                        <p className="dados-numero">{numero(Math.round(v.total / DIAS_NO_ANO), 0)}</p>
                                        <p className="dados-texto">{v.texto} por dia</p>
                                        <p className="dados-total">{numero(v.total, 0)} no ano</p>
                                    </div>
                                ))}
                            </div>
                            {fonteViolencia && (
                                <p className="dados-fonte">
                                    Totais de 2024 divididos por {DIAS_NO_ANO} dias · Fonte:{" "}
                                    {fonteViolencia.fonte_url ? (
                                        <a href={fonteViolencia.fonte_url} target="_blank" rel="noopener noreferrer">
                                            {fonteViolencia.fonte}
                                        </a>
                                    ) : (
                                        fonteViolencia.fonte
                                    )}
                                </p>
                            )}
                        </div>
                    </section>
                )}

                {outros.length > 0 && (
                    <section className="dados-secao">
                        <h2>Outros números</h2>
                        <div className="dados-destaques">
                            {outros.map((i) => (
                                <article key={i.id} className="dados-cartao">
                                    <p className="dados-numero">{formatar(i.valores[0].valor, i.unidade)}</p>
                                    <p className="dados-texto">{i.nome}</p>
                                    <Fonte indicador={i} />
                                </article>
                            ))}
                        </div>
                    </section>
                )}

                {!carregando && indicadores.length > 0 && (
                    <section className="dados-secao">
                        <h2>O que isso significa?</h2>
                        <div className="dados-cartao dados-significa">
                            <p>
                                Os números mostram que as desigualdades de gênero e raça aparecem no trabalho,
                                na renda, na política e na violência. Na Biblioteca, você encontra livros,
                                artigos e vídeos que ajudam a entender por que isso acontece.
                            </p>
                            <Link className="botao botao-contorno" to="/biblioteca">
                                Ler artigos relacionados
                            </Link>
                        </div>
                    </section>
                )}
            </div>
        </main>
    );
}