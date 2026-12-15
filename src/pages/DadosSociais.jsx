import { useEffect, useState } from "react";
import { mensagemDeErro } from "../api";
import api from "../api";

export default function DadosSociais() {
    const [indicadores, setIndicadores] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState("");

    useEffect(() => {
        async function carregarIndicadores() {
            try {
                const resposta = await api.get("/api/indicadores");
                setIndicadores(resposta.data);
            } catch (erroRecebido) {
                setErro(mensagemDeErro(erroRecebido));
            } finally {
                setCarregando(false);
            }
        }
        carregarIndicadores();
    }, []);

    return (
        <main>
            <h1>Dados Sociais</h1>
            {carregando && <p className="carregando">Carregando...</p>}
            {erro && <p className="erro">{erro}</p>}
            {!erro && !carregando && indicadores.length === 0 && (
                <p className="suave">Nenhum indicador cadastrado.</p>
            )}

            {indicadores.map((i) => (
                <article key={i.id}>
                    <h2>{i.nome}</h2>
                    <p>{i.categoria}</p>
                </article>
            ))}
        </main>
    );
}
