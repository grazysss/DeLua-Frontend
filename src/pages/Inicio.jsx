import { useCallback, useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import api, { mensagemDeErro } from "../api.js";
import { useAuth } from "../AuthContext.jsx";
import Carrossel from "../components/Carrossel.jsx";

export default function Inicio() {
    const { usuario } = useAuth();
    const [conteudos, setConteudos] = useState([]);
    const [erro, setErro] = useState("");

    
    const carregar = useCallback(async () => {
        try {
            const { data } = await api.get("/api/conteudos");
            setConteudos(data);
            setErro("");
        } catch (e) {
            setErro(mensagemDeErro(e));
        }
    }, []);

    
    useEffect(() => {
        carregar();
    }, [carregar, usuario]);

    const queridinhos = conteudos
        .filter((c) => c.curtidas > 0)
        .sort((a, b) => b.curtidas - a.curtidas)
        .slice(0, 10);

    const curtidosPorVoce = conteudos.filter((c) => c.curtiu);

    return (
        <main className="inicio">
            <div className="banner-img">
                <img
                    src="/img/banner_bemvindo.png"
                    alt="Banner - Bem Vinda!"
                />
            </div>
            <div className="inicio-conteudo">
                <div className="aviso">
                    <p>
                        Precisa de ajuda agora? Ligue <b>180</b>, a Central de Atendimento à Mulher
                    </p>
                    <NavLink to="/ajuda" className="link">Ver todos os contatos</NavLink>
                </div>
                <div className="pags">
                    <section>
                        <h3>O que você quer encontrar?</h3>
                        <div className="sugestoes">
                            <NavLink to="/biblioteca"><div className="op1">Biblioteca</div></NavLink>
                            <NavLink to="/dados-sociais"><div className="op2">Dados Sociais</div></NavLink>
                            <NavLink to="/ajuda"><div className="op3">Onde Buscar Ajuda</div></NavLink>
                            <NavLink to="/sobre"><div className="op4">Sobre o DeLua</div></NavLink>
                        </div>
                    </section>

                    <section>
                        <h3>Os queridinhos</h3>
                        {erro && <p className="erro">{erro}</p>}
                        {!erro && queridinhos.length > 0 && (
                            <Carrossel conteudos={queridinhos} aoMudar={carregar} rotulo="Os queridinhos" />
                        )}
                        {!erro && queridinhos.length === 0 && (
                            <p className="suave">
                                Ainda não há conteúdos curtidos. <Link to="/biblioteca">Conheça a Biblioteca</Link> e curta seus favoritos.
                            </p>
                        )}
                    </section>

                    <section>
                        <h3>O que você quer encontrar?</h3>
                        <div className="filt">
                            <div className="op1">
                                <h3>RAÇA</h3>
                                <NavLink to="/biblioteca?tema=raça"><p>Saber mais sobre</p></NavLink>
                            </div>
                            <div className="op2">
                                <h3>CLASSES</h3>
                                <NavLink to="/biblioteca?tema=classe"><p>Saber mais sobre</p></NavLink>
                            </div>
                            <div className="op3">
                                <h3>GÊNERO</h3>
                                <NavLink to="/biblioteca?tema=gênero"><p>Saber mais sobre</p></NavLink>
                            </div>
                            <div className="op4">
                                <h3>GERAÇÃO</h3>
                                <NavLink to="/biblioteca?tema=geração"><p>Saber mais sobre</p></NavLink>
                            </div>
                        </div>
                    </section>

                    <section>
                        <h3>Curtidos por você</h3>
                        {!usuario && (
                            <p className="suave">
                                <Link to="/login">Entre na sua conta</Link> para ver aqui os conteúdos que você curtiu.
                            </p>
                        )}
                        {usuario && curtidosPorVoce.length > 0 && (
                            <Carrossel conteudos={curtidosPorVoce} aoMudar={carregar} rotulo="Curtidos por você" />
                        )}
                        {usuario && !erro && curtidosPorVoce.length === 0 && (
                            <p className="suave">
                                Você ainda não curtiu nada. Na <Link to="/biblioteca">Biblioteca</Link>, toque no coração dos seus favoritos.
                            </p>
                        )}
                    </section>

                    <section>
                        <div className="quiz">
                            <h3>Sabia que temos um quiz interativo no DeLua? um Mito ou Verdade!!!</h3>
                            <NavLink to="/mito-verdade"><p>JOGUE AGORA</p></NavLink>
                        </div>
                    </section>
                </div>
            </div>
        </main>
    );
}