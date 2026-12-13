import { useCallback, useEffect, useState } from "react";
import api, { mensagemDeErro } from "../api.js";
import CartaoConteudo from "../components/CartaoConteudo.jsx";

export default function MeusSalvos() {
    const [conteudos, setConteudos] = useState([]);
    const [erro, setErro] = useState("");

    const carregar = useCallback(async () => {
        try {
            const { data } = await api.get("/api/salvos");
            setConteudos(data);
        } catch (e) {
            setErro(mensagemDeErro(e));
        }
    }, []);

    useEffect(() => {
        carregar();
    }, [carregar]);
    
    return (
        <main>
            <h1>Meus salvos</h1>
            {erro && <p className="erro">{erro}</p>}
            {!erro && conteudos.length === 0 && (
                <p className="suave">Você ainda não salvou nada.</p>
            )}
            {conteudos.map((c) => (
                <CartaoConteudo key={c.id} conteudo={c} aoMudar={carregar} />
            ))}
        </main>
    );
}
