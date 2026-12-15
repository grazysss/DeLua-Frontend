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
                    <h3>O que você quer encontrar?</h3>
                    <grid className="sugestoes">
                        <NavLink to="/biblioteca" className="op1_1">Biblioteca</NavLink>
                        <NavLink to="/dados-sociais" className="op2_1">Dados Sociais</NavLink>
                        <NavLink to="/ajuda" className="op3_1">Onde Buscar Ajuda</NavLink>
                        <NavLink to="/sobre" className="op4_1">Sobre o DeLua</NavLink>

                    </grid>
                </div>
            </div>
        </main>
    );
}
