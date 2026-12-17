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

    function aoSair() { 
        sair();
        navegar("/");
    }

    return (
        <>
            <header className="cabecalho">
                <Link to="/">
                    <img src="/img/logo.png" alt="DeLua" height="40" />
                </Link>

                <nav>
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

                    {usuario && <NavLink to="/salvos">Meus salvos</NavLink>}

                    {usuario?.perfil === "admin" && (
                        <NavLink to="/admin/conteudos/novo">
                            Novo conteúdo
                        </NavLink>
                    )}
                </nav>

                {/* se o usuário existir, exibe os dados; se não,  vai exibir o link "Entrar"*/}
                {usuario ? (
                    <MenuPerfil />
                ) : (
                    <Link to="/login">Entrar</Link>
                )} 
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