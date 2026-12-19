import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Briefcase, Home, ShieldAlert } from "lucide-react";
import api, { mensagemDeErro } from "../api.js";

// 2024 teve 366 dias (ano bissexto): usado para transformar totais do ano em "por dia".
const DIAS_NO_ANO = 366;

// A frase de conclusão de cada comparação e o grupo que fica em destaque.
// Sem "destaque", fica em destaque o grupo com o maior número.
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

// Gráficos de cada seção, na ordem em que aparecem.
const GRAFICOS_TRABALHO = [
    "Rendimento habitual médio mensal",
    "Taxa de participação no mercado de trabalho",
    "Mulheres ocupadas com carteira assinada",
    "Ocupação em tempo parcial",
    "Subutilização da força de trabalho",
];
const GRAFICOS_DOMESTICO = [
    "Horas semanais de trabalho doméstico e de cuidados",
    "Realização de trabalho doméstico não remunerado",
    "Trabalho doméstico remunerado",
];

// Indicadores de violência que viram "por dia".
const VIOLENCIA_POR_DIA = [
    ["Registros de stalking contra mulheres", "registros de perseguição (stalking) por dia"],
    ["Registros de violência psicológica contra mulheres", "registros de violência psicológica por dia"],
    ["Tentativas de feminicídio", "tentativas de feminicídio por dia"],
    ["Vítimas de feminicídio", "feminicídios por dia"],
];
const NEGRAS_FEMINICIDIO = "Mulheres negras entre as vítimas de feminicídio";

const numero = (v, casas = 1) => Number(v).toLocaleString("pt-BR", { maximumFractionDigits: casas });

// Mostra um valor com a unidade do indicador.
function formatar(valor, unidade) {
    if (unidade === "%") return `${numero(valor)}%`;
    if (unidade === "R$") return `R$ ${numero(valor, 0)}`;
    if (unidade === "horas/semana") return `${numero(valor)} h`;
    return numero(valor, 0);
}

const anosDe = (indicador) => [...new Set(indicador.valores.map((v) => v.ano))].join(", ");

// "Fonte: Ipea, 2024", com link quando houver.
function Fonte({ indicador }) {
    const nome = indicador.instituicao || indicador.fonte;
    const anos = anosDe(indicador);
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
            {anos && `, ${anos}`}
        </p>
    );
}

// Cartão lilás com o número grande (a conclusão da seção).
function Destaque({ numero, texto, detalhe }) {
    return (
        <article className="dados-cartao dados-cartao-destaque">
            <p className="dados-numero">{numero}</p>
            <p className="dados-texto">{texto}</p>
            <p className="dados-fonte">{detalhe}</p>
        </article>
    );
}

// Cartão com as barras de um indicador.
function Comparacao({ indicador }) {
    const msg = MENSAGENS[indicador.nome] || {};
    const ordenados = [...indicador.valores].sort((a, b) => b.valor - a.valor);
    const maximo = Number(ordenados[0].valor) || 1;
    const destaque = msg.destaque || ordenados[0].recorte;
    return (
        <article className="dados-cartao">
            <h3>{msg.titulo || indicador.nome}</h3>
            <p className="dados-subtitulo">
                {indicador.nome}, {anosDe(indicador)}
            </p>
            <ul className="dados-barras">
                {ordenados.map((v) => (
                    <li key={v.id} className={v.recorte === destaque ? "dados-em-destaque" : ""}>
                        <span>{v.recorte || v.ano}</span>
                        <div className="dados-barra-fundo" aria-hidden="true">
                            <div className="dados-barra" style={{ width: `${(Number(v.valor) / maximo) * 100}%` }} />
                        </div>
                        <strong className="dados-barra-valor">{formatar(v.valor, indicador.unidade)}</strong>
                    </li>
                ))}
            </ul>
            <Fonte indicador={indicador} />
        </article>
    );
}

// Título de cada seção, com ícone.
function TituloSecao({ id, icone: Icone, cor, titulo, subtitulo }) {
    return (
        <div className="dados-titulo-secao">
            <span className={`dados-icone dados-icone-${cor}`} aria-hidden="true">
                <Icone size={22} />
            </span>
            <div>
                <h2 id={id}>{titulo}</h2>
                <p>{subtitulo}</p>
            </div>
        </div>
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
    const fonteCurta = (nome) => {
        const ind = porNome(nome);
        if (!ind) return "";
        return `${ind.instituicao || ind.fonte}, ${anosDe(ind)}`;
    };
    // só os gráficos que existem no banco e têm mais de um valor
    const graficos = (nomes) => nomes.map(porNome).filter((i) => i && i.valores.length > 1);

    // ---- seção 1: trabalho ----
    const rendaM = valorDe("Rendimento habitual médio mensal", "Mulheres");
    const rendaH = valorDe("Rendimento habitual médio mensal", "Homens");
    const graficosTrabalho = graficos(GRAFICOS_TRABALHO);

    // ---- seção 2: trabalho doméstico ----
    const horasM = valorDe("Horas semanais de trabalho doméstico e de cuidados", "Mulheres");
    const horasH = valorDe("Horas semanais de trabalho doméstico e de cuidados", "Homens");
    const vezes = horasM && horasH ? horasM / horasH : null;
    const graficosDomestico = graficos(GRAFICOS_DOMESTICO);

    // ---- seção 3: violência ----
    const feminicidios = valorDe("Vítimas de feminicídio");
    const negras = valorDe(NEGRAS_FEMINICIDIO);
    const violencia = VIOLENCIA_POR_DIA.map(([nome, texto]) => ({ nome, texto, total: valorDe(nome) })).filter(
        (v) => v.total
    );
    const fonteViolencia = violencia.length ? porNome(violencia[0].nome) : null;

    // ---- indicadores que não entraram em nenhuma seção ----
    const usados = new Set([
        ...GRAFICOS_TRABALHO,
        ...GRAFICOS_DOMESTICO,
        ...VIOLENCIA_POR_DIA.map(([n]) => n),
        NEGRAS_FEMINICIDIO,
    ]);
    const outros = indicadores.filter((i) => !usados.has(i.nome));

    const temTrabalho = (rendaM && rendaH) || graficosTrabalho.length > 0;
    const temDomestico = vezes || graficosDomestico.length > 0;
    const temViolencia = feminicidios || negras || violencia.length > 0;

    return (
        <main className="dados">
            <div className="dados-banner">
                <div className="dados-banner-conteudo">
                    <h1>Dados Sociais</h1>
                    <p>
                        Indicadores e estatísticas para entender a realidade de perto, organizados por tema.
                    </p>
                </div>
            </div>

            {indicadores.length > 0 && (
                <nav className="dados-ir" aria-label="Seções da página">
                    <div className="dados-ir-conteudo">
                        <span>Ir para:</span>
                        {temTrabalho && <a href="#trabalho">Mulher no mundo do trabalho</a>}
                        {temDomestico && (
                            <a href="#domestico" className="dados-ir-verde">
                                Trabalho doméstico e cuidados
                            </a>
                        )}
                        {temViolencia && <a href="#violencia">Violência e feminicídio</a>}
                    </div>
                </nav>
            )}

            <div className="dados-conteudo">
                {carregando && <p className="suave">Carregando...</p>}
                {erro && <p className="erro">{erro}</p>}
                {!erro && !carregando && indicadores.length === 0 && (
                    <p className="suave">Nenhum indicador cadastrado.</p>
                )}

                {temTrabalho && (
                    <section className="dados-secao">
                        <TituloSecao
                            id="trabalho"
                            icone={Briefcase}
                            cor="lilas"
                            titulo="Mulher no mundo do trabalho"
                            subtitulo="Renda, emprego e as diferenças entre mulheres negras e brancas."
                        />
                        <div className="dados-grade dados-grade-3">
                            {rendaM && rendaH && (
                                <Destaque
                                    numero={`${Math.round(((rendaH - rendaM) / rendaH) * 100)}% menos`}
                                    texto="é quanto as mulheres ganham em relação aos homens"
                                    detalhe={`${formatar(rendaM, "R$")} contra ${formatar(rendaH, "R$")} · ${fonteCurta("Rendimento habitual médio mensal")}`}
                                />
                            )}
                            {graficosTrabalho.map((i) => (
                                <Comparacao key={i.id} indicador={i} />
                            ))}
                        </div>
                    </section>
                )}

                {temDomestico && (
                    <section className="dados-secao">
                        <TituloSecao
                            id="domestico"
                            icone={Home}
                            cor="verde"
                            titulo="Trabalho doméstico e de cuidados"
                            subtitulo="Quem cuida da casa e das pessoas, com e sem salário."
                        />
                        <div className="dados-grade dados-grade-2">
                            {vezes && (
                                <Destaque
                                    numero={vezes >= 1.95 ? "O dobro" : vezes >= 1.7 ? "Quase o dobro" : `${numero(vezes)} vezes`}
                                    texto="de horas em trabalho doméstico e de cuidados para as mulheres"
                                    detalhe={`${numero(horasM)} h contra ${numero(horasH)} h por semana · ${fonteCurta("Horas semanais de trabalho doméstico e de cuidados")}`}
                                />
                            )}
                            {graficosDomestico.map((i) => (
                                <Comparacao key={i.id} indicador={i} />
                            ))}
                        </div>
                    </section>
                )}

                {temViolencia && (
                    <section className="dados-secao">
                        <TituloSecao
                            id="violencia"
                            icone={ShieldAlert}
                            cor="lilas"
                            titulo="Violência contra a mulher e feminicídio"
                            subtitulo="O que os registros policiais de 2024 mostram."
                        />
                        <div className="dados-grade dados-grade-2">
                            {feminicidios && (
                                <Destaque
                                    numero={`${Math.round(feminicidios / DIAS_NO_ANO)} por dia`}
                                    texto="mulheres foram vítimas de feminicídio em 2024"
                                    detalhe={`${numero(feminicidios, 0)} no ano · ${porNome("Vítimas de feminicídio").instituicao || porNome("Vítimas de feminicídio").fonte}`}
                                />
                            )}
                            {negras && (
                                <Destaque
                                    numero={`${Math.round(negras / 10)} em cada 10`}
                                    texto="vítimas de feminicídio eram mulheres negras"
                                    detalhe={`${numero(negras)}% · ${porNome(NEGRAS_FEMINICIDIO).instituicao || porNome(NEGRAS_FEMINICIDIO).fonte}`}
                                />
                            )}
                            {violencia.length > 0 && (
                                <article className="dados-cartao dados-inteiro">
                                    <h3>A violência no dia a dia</h3>
                                    <div className="dados-por-dia">
                                        {violencia.map((v) => (
                                            <div key={v.nome}>
                                                <p className="dados-numero">{numero(Math.round(v.total / DIAS_NO_ANO), 0)}</p>
                                                <p className="dados-texto">{v.texto}</p>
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
                                </article>
                            )}
                        </div>
                    </section>
                )}

                {/* indicadores cadastrados que ainda não têm seção (ex.: política) */}
                {outros.length > 0 && (
                    <section className="dados-secao">
                        <h2 className="dados-outros-titulo">Outros números</h2>
                        <div className="dados-grade dados-grade-3">
                            {outros.map((i) =>
                                i.valores.length > 1 ? (
                                    <Comparacao key={i.id} indicador={i} />
                                ) : (
                                    <article key={i.id} className="dados-cartao">
                                        <p className="dados-numero dados-numero-medio">
                                            {formatar(i.valores[0].valor, i.unidade)}
                                        </p>
                                        <p className="dados-texto">{i.nome}</p>
                                        <Fonte indicador={i} />
                                    </article>
                                ),
                            )}
                        </div>
                    </section>
                )}

                {!carregando && indicadores.length > 0 && (
                    <section className="dados-secao">
                        <div className="dados-cartao dados-significa">
                            <h3>O que isso significa?</h3>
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