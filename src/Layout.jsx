import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "./AuthContext.jsx";
import MenuPerfil from "./components/MenuPerfil.jsx"; 

const itens = [
    ["/", "Início"], // rota, texto exibido no menu
    ["/biblioteca", "Biblioteca"],
    ["/mito-verdade", "Mito ou Verdade"],
    ["/dados-sociais", "Dados Sociais"],
    ["/ajuda", "Onde Buscar Ajuda"],
    ["/sobre", "Sobre"],
];

export default function Layout() {
    const { usuario, sair } = useAuth();
    const navegar = useNavigate();
    const [menuAberto, setMenuAberto] = useState(false);

    // menu aberto: Esc fecha, a página de trás não rola e, se a tela crescer, ele fecha
    useEffect(() => {
        if (!menuAberto) return;
        const aoTeclar = (e) => e.key === "Escape" && setMenuAberto(false);
        const telaGrande = window.matchMedia("(min-width: 901px)");
        const aoCrescer = (e) => e.matches && setMenuAberto(false);
        document.addEventListener("keydown", aoTeclar);
        telaGrande.addEventListener("change", aoCrescer);
        document.body.style.overflow = "hidden";
        return () => {
            document.removeEventListener("keydown", aoTeclar);
            telaGrande.removeEventListener("change", aoCrescer);
            document.body.style.overflow = "";
        };
    }, [menuAberto]);

    function aoSair() { 
        sair();
        navegar("/");
    }

    return (
        <>
            <header className="cabecalho">
                <button
                    type="button"
                    className="cabecalho-hamburguer"
                    aria-label="Abrir menu"
                    aria-expanded={menuAberto}
                    aria-controls="menu-lateral"
                    onClick={() => setMenuAberto(true)}
                >
                    <Menu size={26} aria-hidden="true" />
                </button>

                <Link to="/">
                    <img src="/img/logo.png" alt="DeLua" height="40" />
                </Link>

                <nav
                    id="menu-lateral"
                    className={"menu-lateral" + (menuAberto ? " aberto" : "")}
                    onClick={() => setMenuAberto(false)}
                >
                    <div className="menu-lateral-topo">
                        <img src="/img/logo.png" alt="DeLua" height="40" />
                        <button
                            type="button"
                            className="menu-lateral-fechar"
                            aria-label="Fechar menu"
                        >
                            <X size={26} aria-hidden="true" />
                        </button>
                    </div>

                    {itens.map(([caminho, texto]) => (
                        <NavLink
                            key={caminho}
                            to={caminho}
                            end={caminho === "/"}
                            className={({ isActive }) =>
                                isActive ? "ativo" : ""
                            }
                        >
                            {texto}
                        </NavLink>
                    ))}
                </nav>

                {/* se o usuário existir, exibe os dados; se não,  vai exibir o link "Entrar"*/}
                {usuario ? (
                    <MenuPerfil />
                ) : (
                    <Link to="/login" className="cabecalho-entrar">Entrar</Link>
                )} 

                <div
                    className={"menu-fundo" + (menuAberto ? " aberto" : "")}
                    onClick={() => setMenuAberto(false)}
                    aria-hidden="true"
                />
            </header>

            <div className="conteudo">
                <Outlet />
            </div>

            {/* rodapé: sobre o DeLua, navegação e números de ajuda */}
            <footer className="rodape">
                <div className="rodape-conteudo">
                    <div className="rodape-coluna">
                        <img src="/img/logo.png" alt="DeLua" height="44" />
                        <p>
                            Plataforma educativa sobre saúde feminina, direitos e
                            enfrentamento à violência de gênero.
                        </p>
                    </div>

                    <nav className="rodape-coluna" aria-label="Rodapé">
                        <h2>Navegação</h2>
                        {/* a mesma lista do menu de cima, sem o "Início" */}
                        {itens.slice(1).map(([caminho, texto]) => (
                            <Link key={caminho} to={caminho}>
                                {texto}
                            </Link>
                        ))}
                    </nav>

                    <div className="rodape-coluna">
                        <h2>Precisa de ajuda?</h2>
                        <p className="rodape-numero">
                            <strong>180</strong> Central de Atendimento à Mulher
                        </p>
                        <p className="rodape-numero">
                            <strong>190</strong> Polícia Militar, em emergência
                        </p>
                        <Link className="rodape-mais" to="/ajuda">
                            Ver todos os contatos
                        </Link>
                    </div>
                </div>

                <p className="rodape-final">
                    Projeto Final de Programação para Internet · IFRN, Campus Pau dos Ferros · 2026
                </p>
            </footer>
        </>
    );
}