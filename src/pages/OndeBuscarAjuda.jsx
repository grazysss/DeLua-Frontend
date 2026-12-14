import { useEffect, useState } from "react";
import api, { mensagemDeErro } from "../api.js";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext.jsx";

export default function OndeBuscarAjuda() {
    const { usuario } = useAuth();
    const navegar = useNavigate();
    const [situacoes, setSituacoes] = useState([]);
    const [servicos, setServicos] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState("");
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

            <section>
                <h2>Quer ajudar a causa?</h2>

                <p>
                    Faça parte da rede de profissionais que desejam contribuir
                    para uma sociedade mais acolhedora.
                </p>

                <button type="button" onClick={abrirFormulario}>
                    Quero ajudar a causa
                </button>
            </section>

            {formularioAberto && (
                <section>
                    <h2>Formulário de inscrição profissional</h2>

                    <p>
                        Preencha seus dados para participar da rede de
                        profissionais colaboradores do DeLua.
                    </p>

                    <form onSubmit={enviarInscricao}>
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
                            <input
                                id="modalidade"
                                name="modalidade"
                                type="text"
                                value={camposProfissional.modalidade}
                                onChange={mudarCampo}
                                minLength={2}
                                maxLength={20}
                                required
                            />
                        </div>

                        <div>
                            <label htmlFor="disponibilidade">
                                Disponibilidade:
                            </label>
                            <input
                                id="disponibilidade"
                                name="disponibilidade"
                                type="text"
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
                                value={camposProfissional.contato}
                                onChange={mudarCampo}
                                minLength={3}
                                maxLength={160}
                                required
                            />
                        </div>

                        <button type="submit" disabled={enviando}>
                            {enviando ? "Enviando..." : "Enviar inscrição"}
                        </button>
                    </form>

                    {erroFormulario && <p>{erroFormulario}</p>}
                </section>
            )}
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
