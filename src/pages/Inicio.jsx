import { NavLink } from "react-router-dom";
import OndeBuscarAjuda from "./OndeBuscarAjuda";
import api from "../api";

export default function Inicio() {
    return (
        <main className="inicio">
            <div className="banner-img">
                <img
                    src="public/img/banner_bemvindo.png"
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
                        <p>Inserir cards aqui em carrossel</p>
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
                        <p>Inserir cards aqui em carrossel</p>
                    </section>
                </div>
            </div>
        </main>
    );
}
