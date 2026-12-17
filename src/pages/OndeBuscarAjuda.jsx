import { useState } from "react";
import api, { mensagemDeErro } from "../api.js";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext.jsx";
import { ExternalLink, FileText, PlayCircle } from "lucide-react";

export default function OndeBuscarAjuda() {
    const { usuario } = useAuth();
    const navegar = useNavigate();
    const [formularioAberto, setFormularioAberto] = useState(false);

    const [camposProfissional, setCamposProfissional] = useState({
        profissao: "",
        registro_profissional: "",
        modalidade: "",
        disponibilidade: "",
        contato: "",
    });
    const [enviando, setEnviando] = useState(false);
    const [erroFormulario, setErroFormulario] = useState("");

    function abrirFormulario() {
        if (!usuario) {
            navegar("/login");
            return;
        }

        setFormularioAberto(true);
    }

    function mudarCampo(e) {
        const { name, value } = e.target;

        setCamposProfissional((estadoAnterior) => ({
            ...estadoAnterior,
            [name]: value,
        }));
    }

    async function enviarInscricao(e) {
        e.preventDefault();

        setErroFormulario("");
        setEnviando(true);

        try {
            await api.post("/api/profissionais", camposProfissional);

            alert("Inscrição enviada! Seu cadastro está aguardando aprovação.");

            setCamposProfissional({
                profissao: "",
                registro_profissional: "",
                modalidade: "",
                disponibilidade: "",
                contato: "",
            });

            setFormularioAberto(false);
        } catch (erroRecebido) {
            setErroFormulario(mensagemDeErro(erroRecebido));
        } finally {
            setEnviando(false);
        }
    }

    return (
        <main className="ajuda">
            <div className="ajuda-banner">
                <div className="ajuda-banner-conteudo">
                    <h1>Onde buscar ajuda</h1>
                    <p>Contatos, vídeos e profissionais para quando você precisar.</p>
                </div>
            </div>

            <div className="ajuda-conteudo">

            <section className="ajuda-secao">
                <h3>Em situação de risco?</h3>
                <div className="ajuda-numeros">
                    {numerosEmergencia.map((n) => (
                        <article key={n.numero} className="ajuda-numero">
                            <h3>{n.numero}</h3>
                            <p>{n.nome}</p>
                        </article>
                    ))}
                </div>
            </section>

            <section className="ajuda-secao">
                <h3>Situações que precisam de atenção</h3>
                <p className="ajuda-intro">
                    Conheça algumas situações, entenda seus direitos e encontre
                    orientações para buscar apoio.
                </p>

                <div className="ajuda-situacoes">
                    {situacoes.map((situacao) => (
                        <article key={situacao.titulo} className="ajuda-situacao">
                            <h3>{situacao.titulo}</h3>

                            <h4>Orientações</h4>
                            <p>{situacao.orientacao}</p>

                            <h4>Onde encontrar apoio?</h4>
                            <ul>
                                {situacao.servicos.map((servico) => (
                                    <li key={servico}>{servico}</li>
                                ))}
                            </ul>
                        </article>
                    ))}
                </div>
            </section>

            <section className="ajuda-secao">
                <h3>Para saber mais</h3>
                <p className="ajuda-intro">
                    Leituras e vídeos de fontes confiáveis para reconhecer a violência e
                    conhecer os caminhos de proteção.
                </p>

                <h4 className="ajuda-subtitulo">
                    <FileText size={20} aria-hidden="true" /> Leituras e guias
                </h4>
                <div className="ajuda-materiais">
                    {leituras.map((m) => (
                        <Material key={m.url} material={m} />
                    ))}
                </div>

                <h4 className="ajuda-subtitulo">
                    <PlayCircle size={20} aria-hidden="true" /> Vídeos
                </h4>
                <div className="ajuda-materiais">
                    {videos.map((m) => (
                        <Material key={m.url} material={m} video />
                    ))}
                </div>
            </section>

            <section className="ajuda-secao">
                <h3>Quer ajudar a causa?</h3>

                <div className="ajuda-ajudar">
                    <p>
                        Faça parte da rede de profissionais que desejam contribuir
                        para uma sociedade mais acolhedora.
                    </p>

                    <button type="button" className="botao" onClick={abrirFormulario}>
                        Quero ajudar a causa
                    </button>
                </div>
            </section>

            {formularioAberto && (
                <section className="ajuda-secao">
                    <h2>Formulário de inscrição profissional</h2>

                    <p className="ajuda-intro">
                        Preencha seus dados para participar da rede de
                        profissionais colaboradores do DeLua.
                    </p>

                    <form onSubmit={enviarInscricao} className="ajuda-form">
                        <div>
                            <label htmlFor="profissao">Profissão:</label>
                            <input
                                id="profissao"
                                name="profissao"
                                type="text"
                                value={camposProfissional.profissao}
                                onChange={mudarCampo}
                                minLength={2}
                                maxLength={60}
                                required
                            />
                        </div>

                        <div>
                            <label htmlFor="registro_profissional">
                                Registro profissional:
                            </label>
                            <input
                                id="registro_profissional"
                                name="registro_profissional"
                                type="text"
                                value={camposProfissional.registro_profissional}
                                onChange={mudarCampo}
                                minLength={2}
                                maxLength={40}
                                required
                            />
                        </div>

                        <div>
                            <label htmlFor="modalidade">Modalidade:</label>
                        <select
                            id="modalidade"
                            name="modalidade"
                            value={camposProfissional.modalidade}
                            onChange={mudarCampo}
                            required
                            >
                                <option value="">Escolha uma opção</option>
                                <option value="Online">Online</option>
                                <option value="Presencial">Presencial</option>
                                <option value="Online e presencial">Online e presencial</option>
                        </select>
                        </div>

                        <div>
                            <label htmlFor="disponibilidade">
                                Disponibilidade:
                            </label>
                            <input
                                id="disponibilidade"
                                name="disponibilidade"
                                type="text"
                                placeholder="Ex.: terças e quintas, à tarde" 
                                value={camposProfissional.disponibilidade}
                                onChange={mudarCampo}
                                maxLength={160}
                            />
                        </div>

                        <div>
                            <label htmlFor="contato">Contato:</label>
                            <input
                                id="contato"
                                name="contato"
                                type="text"
                                placeholder="E-mail ou telefone profissional" 
                                value={camposProfissional.contato}
                                onChange={mudarCampo}
                                minLength={3}
                                maxLength={160}
                                required
                            />
                        </div>

                        <button type="submit" className="botao" disabled={enviando}>
                            {enviando ? "Enviando..." : "Enviar inscrição"}
                        </button>
                    </form>

                    {erroFormulario && <p className="erro" role="alert">{erroFormulario}</p>}
                </section>
            )}
            </div>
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

// Situações que precisam de atenção (textos revisados pela Anna Clara).
const situacoes = [
    {
        titulo: "Violência doméstica e familiar",
        orientacao: "A Lei Maria da Penha reconhece cinco formas de violência: física, psicológica, sexual, patrimonial e moral. Controle, humilhações e ameaças também são violência. Você pode denunciar e pedir medida protetiva de urgência na delegacia, de preferência na Delegacia da Mulher. Em perigo imediato, ligue 190.",
        servicos: ["Central de Atendimento à Mulher (180)", "Delegacia da Mulher (DEAM)", "Polícia Militar (190), em emergência", "CRAS e CREAS do seu município"],
    },
    {
        titulo: "Violência sexual",
        orientacao: "Procure um serviço de saúde o quanto antes, de preferência em até 72 horas, para receber medicamentos que previnem HIV, ISTs e gravidez. O atendimento no SUS é obrigatório e não depende de boletim de ocorrência. Você decide se e quando quer denunciar.",
        servicos: ["Hospital ou UPA mais próxima", "Central de Atendimento à Mulher (180)", "Delegacia da Mulher (DEAM)"],
    },
    {
        titulo: "Assédio sexual no trabalho ou na escola",
        orientacao: "É crime quando alguém se aproveita da posição de chefe ou superior para constranger com intenção sexual. Anote datas, guarde mensagens e procure testemunhas. Denuncie à ouvidoria ou ao setor responsável, ao sindicato ou ao Ministério Público do Trabalho.",
        servicos: ["Ministério Público do Trabalho", "Central de Atendimento à Mulher (180)"],
    },
    {
        titulo: "Violência digital",
        orientacao: "Exposição de fotos íntimas, perfis falsos, ameaças e perseguição online são crimes. Antes de bloquear, tire prints com data e link, denuncie na própria plataforma e registre ocorrência na delegacia.",
        servicos: ["Delegacia de crimes cibernéticos (ou qualquer delegacia)", "SaferNet Brasil", "Central de Atendimento à Mulher (180)"],
    },
    {
        titulo: "Violência obstétrica",
        orientacao: "No pré-natal, no parto e no pós-parto, você tem direito a acompanhante, a informação e a ser tratada com respeito. Procedimentos sem consentimento, humilhações e negar alívio da dor podem ser violência. Registre a reclamação na ouvidoria.",
        servicos: ["Ouvidoria do SUS (136)", "Defensoria Pública"],
    },
    {
        titulo: "Violência política de gênero",
        orientacao: "Ataques, ameaças ou discriminação para impedir uma mulher de se candidatar ou de exercer um cargo são crime. Guarde provas e denuncie ao Ministério Público Eleitoral ou à Justiça Eleitoral.",
        servicos: ["Ministério Público Eleitoral", "Justiça Eleitoral"],
    },
];

// Cartão de leitura ou vídeo: o cartão inteiro é o link (abre em outra aba).
function Material({ material, video = false }) {
    return (
        <a
            className={video ? "ajuda-material ajuda-material-video" : "ajuda-material"}
            href={material.url}
            target="_blank"
            rel="noopener noreferrer"
        >
            {video && (
                <div className="ajuda-material-capa">
                    {material.youtube ? (
                        <img
                            src={`https://img.youtube.com/vi/${material.youtube}/hqdefault.jpg`}
                            alt=""
                            loading="lazy"
                        />
                    ) : (
                        <PlayCircle size={44} aria-hidden="true" />
                    )}
                </div>
            )}
            <div className="ajuda-material-corpo">
                <h5>{material.titulo}</h5>
                <p>{material.descricao}</p>
                <span className="ajuda-material-rodape">
                    {material.fonte && `${material.fonte} · `}
                    {video ? "Assistir" : "Ler"}
                    <ExternalLink size={14} aria-hidden="true" />
                </span>
            </div>
        </a>
    );
}

const leituras = [
    {
        titulo: "Lei Maria da Penha: conheça seus direitos",
        descricao: "Explica as cinco formas de violência doméstica e os mecanismos de proteção às mulheres.",
        fonte: "Presidência da República",
        url: "https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2006/lei/l11340.htm",
    },
    {
        titulo: "Guia Prático de Cuidado à Mulher em Situação de Violência",
        descricao: "Material sobre identificação da violência, acolhimento e atendimento adequado.",
        fonte: "Ministério da Saúde",
        url: "https://www.gov.br/saude/pt-br/centrais-de-conteudo/publicacoes/guias-e-manuais/2025/" +
            "guia-pratico-de-cuidado-a-mulher-em-situacao-de-violencia.pdf",
    },
    {
        titulo: "O Digital é Nosso Lugar",
        descricao: "Aborda violência digital, exposição de imagens, perseguição online, perfis falsos e ameaças na internet.",
        fonte: "Ministério das Mulheres",
        url: "https://www.gov.br/mulheres/pt-br/central-de-conteudos/campanhas/2026/o-digital-e-nosso-lugar",
    },
    {
        titulo: "10 mitos sobre violência doméstica e familiar",
        descricao: "Esclarece dúvidas sobre relacionamentos abusivos, controle, ciúmes e direitos das mulheres.",
        fonte: "Ministério das Mulheres",
        url: "https://www.gov.br/mulheres/pt-br/central-de-conteudos/noticias/2026/agosto-defeso-eleitoral/" +
            "conheca-10-mitos-sobre-violencia-domestica-e-familiar-contra-a-mulher-" +
            "que-dificultam-a-busca-por-ajuda",
    },
    {
        titulo: "Violência Doméstica e Familiar contra as Mulheres",
        descricao: "Apresenta as formas de violência contra mulheres (física, psicológica, sexual, patrimonial, moral e vicária), como elas violam direitos e quais canais oferecem apoio.",
        fonte: "Ministério da Justiça e Segurança Pública",
        url: "https://www.gov.br/mj/pt-br/assuntos/sua-seguranca/seguranca-publica/susp-mulheres/violencia-domestica-e-familiar",
    },
    {
        titulo: "Parto, mulher negra e violência: corpos invisíveis?",
        descricao: "Discute a relação entre racismo, desigualdade de gênero e violência obstétrica, e as desigualdades no atendimento a mulheres negras durante o parto.",
        fonte: "Boletim do Instituto de Saúde (SP)",
        url: "https://periodicos.saude.sp.gov.br/bis/article/view/35278",
    },
    {
        titulo: "Enfrentamento à Violência Política contra as Mulheres",
        descricao: "Diagnóstico do Grupo de Trabalho Interministerial sobre a violência política no Brasil e os obstáculos enfrentados por candidatas, representantes e lideranças femininas.",
        fonte: "Ministério das Mulheres",
        url: "https://www.gov.br/mulheres/pt-br/central-de-conteudos/noticias/2024/agosto/" +
            "grupo-de-trabalho-apresenta-propostas-para-enfrentar-a-violencia-politica-contra-as-mulheres",
    },
];

const videos = [
    {
        titulo: "Violência doméstica e familiar: como identificar e pedir ajuda",
        descricao: "Mostra como reconhecer comportamentos abusivos e quais caminhos seguir para buscar ajuda e proteção.",
        url: "https://www.youtube.com/watch?v=RvKKMsn0Elw",
        youtube: "RvKKMsn0Elw",
    },
    {
        titulo: "Violência contra a mulher não é normal",
        descricao: "Aborda sinais de relacionamentos abusivos, controle e violência.",
        url: "https://www.youtube.com/watch?v=wruPL0AHac8",
        youtube: "wruPL0AHac8",
    },
    {
        titulo: "Campanha de Enfrentamento à Violência Contra a Mulher",
        descricao: "Apresenta diferentes formas de violência e destaca a importância da rede de apoio.",
        url: "https://www.youtube.com/watch?v=jZ3dZ1-czwY",
        youtube: "jZ3dZ1-czwY",
    },
    {
        titulo: "Assédio sexual no trabalho: o que fazer?",
        descricao: "Explica como identificar o assédio no ambiente profissional, com exemplos, e quais caminhos de denúncia existem.",
        fonte: "Tribunal Superior do Trabalho",
        url: "https://www.youtube.com/watch?v=0U1ND8n9Mxk",
        youtube: "0U1ND8n9Mxk",
    },
    {
        titulo: "Como pessoas próximas podem apoiar mulheres em situação de violência",
        descricao: "Filme da campanha Feminicídio Zero com três situações em que familiares e amigos reconhecem sinais de violência, acolhem e ajudam na busca por apoio.",
        fonte: "Ministério das Mulheres",
        url: "https://www.gov.br/mulheres/pt-br/central-de-conteudos/noticias/2024/agosto/" +
            "filme-da-campanha-feminicidio-zero-traz-exemplos-de-como-pessoas-proximas-" +
            "podem-apoiar-a-mulher-em-situacao-de-violencia",
    },
    {
        titulo: "Violência Política de Gênero Existe",
        descricao: "Série de vídeos sobre as formas de violência política contra mulheres: discriminação, ataques e obstáculos à participação na política.",
        fonte: "Justiça Eleitoral",
        url: "https://www.justicaeleitoral.jus.br/tse-mulheres",
    },
    {
        titulo: "Informação e conscientização contra a violência obstétrica",
        descricao: "Seis vídeos sobre os direitos da mulher no pré-natal, no parto e no pós-parto, para reconhecer desrespeito nos serviços de saúde.",
        fonte: "UFPR",
        url: "https://ufpr.br/informacao-e-conscientizacao-sao-estrategias-contra-a-violencia-obstetrica",
    },
];